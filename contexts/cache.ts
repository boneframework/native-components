import { createContext } from "react";

export interface CacheContextProps {
    blacklist: string[];
    cacheExpiryMinutes: number;
}

const CacheContext = createContext<CacheContextProps>({
    blacklist: [],
    cacheExpiryMinutes: 0
});

export default CacheContext;
