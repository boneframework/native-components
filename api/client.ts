import {ApiOkResponse, ApiResponse, ApisauceInstance, create} from 'apisauce';

import cache from '../utilities/cache';

// import cacheSettings from '../../../../config/cache';

const apiClient: ApisauceInstance  = create({
    baseURL: process.env.EXPO_PUBLIC_API_URL
});

type RequestConfig = Parameters<ApisauceInstance['get']>[2];

const get = apiClient.get;

apiClient.get = async <T, U = T>(url: string, params?: {}, axiosConfig?: RequestConfig): Promise<ApiResponse<T, U>> => {
    const response = await get<T, U>(url, params, axiosConfig);

    if (response.ok) {
        // @todo re-enable caching later
        // if (cacheSettings.blacklist.includes(url) === false) {
        //     cache.store(url, response.data);
        // }

        return response;
    }

    const data = await cache.get(url);

    // A cached copy stands in for a failed request: only ok and data are set.
    return data ? {ok: true, data: data} as ApiOkResponse<T> : response;
}

export default apiClient;
