import {ImageBackground, Keyboard, StyleSheet, View} from "react-native";
import {Href, router, useGlobalSearchParams} from 'expo-router';
import { ImageBackgroundProps } from "expo-image";
import React, {useEffect, useState} from "react";

import ActivityIndicator from "../components/ActivityIndicator";
import Background from "../components/Background";
import {ErrorMessage, Form, FormField, SubmitButton} from "../components/forms";
import ResendActivationScreen from "../screens/ResendActivationlScreen";
import SetPasswordScreen, { SetPasswordValues } from "../screens/SetPasswordScreen";
import { SettingsContextProps } from "../contexts/settings";
import useApi from "../hooks/useApi";
import useAuth from "../hooks/useAuth";

import userApi from "../api/users";
import useColors from "@boneframework/native-components/hooks/useColors";

interface ActivateUserScreenProps {
    settings: SettingsContextProps;
    loginRedirect: Href;
    resendActivationEmailRedirect?: Href;
    backgroundSource?: ImageBackgroundProps['source'] | null;
}

interface TokenResponse {
    access_token: string;
    expires_in: number;
    refresh_token: string;
    token_type: string;
}

function ActivateUserScreen({settings, loginRedirect, resendActivationEmailRedirect, backgroundSource = null}: ActivateUserScreenProps) {
    const STATUS_BEGIN = 'start_validating';
    const STATUS_VALIDATE = 'validate_email_token';
    const STATUS_RESEND = 'resend_email_token';
    const STATUS_SET_PASSWORD = 'set_password';

    const activationApi = useApi(userApi.activateAccount);
    const resendActivationApi = useApi(userApi.resendactivationEmail);
    const validateEmailTokenApi = useApi(userApi.validateEmailToken);

    const [status, setStatus] = useState(STATUS_BEGIN);
    const [error, setError] = useState<string>();
    const [tokenError, setTokenError] = useState<string>();

    const {login} = useAuth();
    const params = useGlobalSearchParams<{email: string, token: string}>();
    const email = params.email;
    const token = params.token;

    const colors = useColors();

    const validateEmailToken = async () => {
        setStatus(STATUS_VALIDATE);
        const result = await validateEmailTokenApi.request(email, token);

        if (result.data.ok) {
            setStatus(STATUS_SET_PASSWORD);
        }

        if (result.data.error) {
            setTokenError(result.data.error);

            switch (result.data.error) {
                case 'The email link has expired.':
                    setStatus(STATUS_RESEND);
                    break;
            }
        }
    }

    const convertResponse = (data: TokenResponse) => {
        return {
            accessToken: data.access_token,
            expiresIn: data.expires_in,
            refreshToken: data.refresh_token,
            tokenType: data.token_type,
        }
    }

    const handleSubmit = async (userInfo: SetPasswordValues) => {
        Keyboard.dismiss();
        try {
            const result = await activationApi.request(email, token, settings.clientId, userInfo.password);

            if (!result.ok) {
                if (result.data) {
                    switch (result.data.error) {
                        case 'The email link has expired.':
                        case 'A matching email link was not found':
                        case 'The token did not match.':
                            setTokenError(result.data.error);
                            break;
                    }
                    setError(result.data.error);
                } else {
                    setError('An unexpected error occured');
                    console.error(result);
                }

                return;
            }

            login(convertResponse(result.data)).then(() => router.navigate(loginRedirect));
        } catch (error) {
            setError(error instanceof Error ? error.message : String(error));
            console.error(error);
        }

    };

    const resendActivationEmail = async () => {
        resendActivationApi
            .request(email)
            .then(() => {
                setStatus(STATUS_VALIDATE);
                router.back();
                if (resendActivationEmailRedirect) {
                    router.navigate(resendActivationEmailRedirect);
                }
            })
            .catch(console.error);
    }

    useEffect(() => {
        if (status === STATUS_BEGIN) {
            validateEmailToken();
        }
    });

    return (
        <>
            <ActivityIndicator visible={activationApi.loading || resendActivationApi.loading || validateEmailTokenApi.loading} type={'overlay'}/>
            <Background blurRadius={10} style={styles.container} imageSource={backgroundSource} gradientColors={colors.bgGradient} >
                { (status === STATUS_SET_PASSWORD || status === STATUS_VALIDATE)  && <SetPasswordScreen submitCallback={handleSubmit} error={error}/> }
                { status === STATUS_RESEND && <ResendActivationScreen tokenError={tokenError} submitCallback={resendActivationEmail}/> }
            </Background>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20
    }
})

export default ActivateUserScreen;


