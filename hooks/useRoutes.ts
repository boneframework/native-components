import { useContext } from "react";

import RoutesContext from "../contexts/routes";

const useRoutes = () => {
    return useContext(RoutesContext);
}

export default useRoutes;
