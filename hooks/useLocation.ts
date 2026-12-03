import {useEffect, useState} from "react";
import * as Location from "expo-location";

const useLocation = () => {
    const [location, setLocation] = useState<{latitude?: number, longitude?: number}>({});

    const getLocation = async () => {
        try {
            const {granted} =  await Location.requestForegroundPermissionsAsync();

            if (!granted) {
                return;
            }

            const position = await Location.getLastKnownPositionAsync();

            if (!position) {
                return;
            }

            const {coords: {longitude, latitude}} = position;
            setLocation({latitude, longitude})
        } catch (e) {
            console.log(e)
        }

    }

    useEffect(() => {
        getLocation();

    }, []);

    return location;
};

export default useLocation;
