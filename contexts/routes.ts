import { createContext } from "react";

// The app's route names, passed to BoneNativeProvider. The library itself
// only needs USER_ACTIVATION (the deep link from the activation email).
export interface Routes {
    USER_ACTIVATION: string;
    [name: string]: string;
}

const RoutesContext = createContext<Routes>({
    USER_ACTIVATION: '/user/activate',
});

export default RoutesContext;
