import { createContext } from "react";

export interface ApiContextProps {
    baseURL: string;
}

const ApiContext = createContext<ApiContextProps>({
    baseURL: ""
});

export default ApiContext;
