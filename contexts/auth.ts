import { createContext } from "react";

export interface AuthToken {
    accessToken: string;
    expiresIn?: number;
    refreshToken?: string;
    tokenType?: string;
}

export interface Country {
    iso: string;
    [key: string]: unknown;
}

export interface Person {
    firstname?: string;
    middlename?: string;
    lastname?: string;
    aka?: string;
    dob?: string;
    birthplace?: string;
    country?: Country | null;
    image?: string | null;
    backgroundImage?: string | null;
    [key: string]: unknown;
}

export interface User {
    authToken?: AuthToken;
    email?: string;
    person?: Person;
    [key: string]: unknown;
}

export interface AuthContextProps {
    login: (authToken: AuthToken) => Promise<void>;
    logout: () => void;
    updateUser: (user: User) => void | Promise<void>;
    user?: User | null;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextProps>({
    login: async () => {},
    logout: () => null,
    updateUser: () => {},
    user: null,
    isLoading: true
});

export default AuthContext;
