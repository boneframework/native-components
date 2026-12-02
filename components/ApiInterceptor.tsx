import React, {useEffect} from 'react';

import apiClient from "../api/client";
import authStorage from "../utilities/authStorage";
import useAuth from '../hooks/useAuth';
import useSettings from '@boneframework/native-components/hooks/useSettings';
import { AuthToken } from '../contexts/auth';
import { SettingsContextProps } from '../contexts/settings';

interface TokenResponse {
    access_token: string;
    expires_in: number;
    refresh_token: string;
    token_type: string;
}

// call to refresh an access token using our refresh token
const refreshToken = async (token: string, settings: SettingsContextProps): Promise<AuthToken> => {
    const formData = new FormData();
    formData.append('client_id', settings.clientId);
    formData.append('grant_type', 'refresh_token');
    formData.append('refresh_token', token);
    formData.append('scope', 'basic');

    const result = await apiClient.post<TokenResponse>(settings.discovery.tokenEndpoint, formData, {
        headers: {'Content-Type': 'multipart/form-data'}
    });

    if (!result.data) {
        throw new Error('no response from the token endpoint');
    }

    const newToken = {
        accessToken: result.data.access_token,
        expiresIn: result.data.expires_in,
        refreshToken: result.data.refresh_token,
        tokenType: result.data.token_type,
    };
    authStorage.storeAuthToken(newToken);

    return newToken;
}

function ApiInterceptor() {
    const {user, logout} = useAuth();
    const settings = useSettings();
    let refreshing: Promise<AuthToken> | null = null;

    const addTransformers = () => {

        const requestTransformers = apiClient.asyncRequestTransforms.length;
        const responseTransformers = apiClient.asyncResponseTransforms.length;
        const transformersAdded = requestTransformers + responseTransformers > 1;

        if (!transformersAdded) {
            apiClient.addAsyncRequestTransform(async request => {
                const authToken = await authStorage.getAuthToken();

                if (!authToken) {
                    return;
                }

                if (settings.xDebugHeader === true) {
                    if (!request.params) {
                        request.params = [];
                    }
                    request.params['XDEBUG_SESSION'] = 'PHPSTORM';
                }

                if (request.headers) {
                    request.headers['Authorization']  = 'Bearer ' + authToken.accessToken;
                }
            });

            // check for a 401 response (expired access token), use refresh token to fetch new access token, retry request
            apiClient.addAsyncResponseTransform(async response => {
                if (response.ok) {
                    return response.data;
                }

                if (response.problem) {
                    const originalConfig = response.config as (NonNullable<typeof response.config> & {retry?: boolean}) | undefined;

                    //Access Token was expired, grab a fresh one using the refresh token and try again
                    if (originalConfig && originalConfig.url !== settings.discovery.authEndpoint && response.status === 401 && !originalConfig.retry) {
                        // settimng retry flag to allow retrying once and not loop infinitely
                        originalConfig.retry = true;
                        try {
                            const token = await authStorage.getAuthToken();
                            if (token?.refreshToken) {
                                // first request to refresh will call the method, all the other requests will await the promise
                                // so only one call to refresh will be made in the case of multile async 401s
                                refreshing = refreshing ? refreshing : refreshToken(token.refreshToken, settings);
                                await refreshing;
                                refreshing = null;

                                return apiClient.any(originalConfig);
                            } else {
                                return logout();
                            }
                        } catch (_error) {
                            // if we get here, the refresh token has also expired, log the user out.
                            return logout();
                        }
                    }

                    return Promise.reject(response.problem);
                }
            });
        }
    }

    useEffect( () => {
        addTransformers();
    }, []);

    return null;
}

export default ApiInterceptor;
