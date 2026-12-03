import * as Linking from "expo-linking";
import {useEffect} from "react";
import {router} from 'expo-router';

import useRoutes from './useRoutes';

const useLinking = () => {
    const url = Linking.useURL();
    const routes = useRoutes();

    useEffect(() => {
        if (url) {
            const parts = Linking.parse(url);
            if (parts.path !== null && parts.path !== '') {
                switch (parts.path) {
                    case routes.USER_ACTIVATION:
                        router.navigate({pathname: routes.USER_ACTIVATION, params: parts.queryParams ?? undefined});
                        break;
                }
            }
        }
    }, [url]);

    return url;
};

export default useLinking;
