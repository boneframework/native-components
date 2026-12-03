import React from "react";

import ApiContext, { ApiContextProps } from "../contexts/api";
import CacheContext, { CacheContextProps } from "../contexts/cache";
import ColorContext from "../contexts/colors";
import RoutesContext, { Routes } from "../contexts/routes";
import SettingsContext, { SettingsContextProps } from "../contexts/settings";
import { ThemeColors } from "../contexts/theme";

export interface BoneNativeProviderProps {
    api: ApiContextProps;
    cache: CacheContextProps;
    colors: ThemeColors;
    routes: Routes;
    settings: SettingsContextProps;
    // Accepted for compatibility; nothing in the library reads the app's styles
    // (useStyle builds its styles from the colours).
    styles?: object;
    children: React.ReactNode;
}

const BoneNativeProvider = ({api, cache, colors, routes, settings, children}: BoneNativeProviderProps) => (
    <ApiContext.Provider value={api}>
        <CacheContext.Provider value={cache}>
            <ColorContext.Provider value={colors}>
                <SettingsContext.Provider value={settings}>
                    <RoutesContext.Provider value={routes}>
                        {children}
                    </RoutesContext.Provider>
                </SettingsContext.Provider>
            </ColorContext.Provider>
        </CacheContext.Provider>
    </ApiContext.Provider>
);

export default BoneNativeProvider;
