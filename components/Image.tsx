import {Image as ExpoImage, ImageErrorEventData, ImageProps as ExpoImageProps} from "expo-image";

import useAuth from "../hooks/useAuth";
import useColors from "@boneframework/native-components/hooks/useColors";
import { useContext } from "react";
import ApiContext from "@boneframework/native-components/contexts/api";

interface ImageProps extends Omit<ExpoImageProps, 'onError'> {
    uri?: string;
    // Not used.
    onPress?: () => void;
    handleError?: (error: ImageErrorEventData) => void;
}

function Image({style, uri, onPress, handleError = error => console.error, source, ...rest}: ImageProps) {
    const {user} = useAuth();
    const colors = useColors();
    const settings = useContext(ApiContext);

    const tryAgain = async (error: ImageErrorEventData) => {
        handleError(error);
        setTimeout(() => {}, 1000);
    };
    const accessToken = user?.authToken?.accessToken;
    let imageSource: ExpoImageProps['source'];
    let protectedUri = false;

    if (typeof source === 'object' && source !== null && 'uri' in source && typeof source.uri === 'string') {
        imageSource = source;

        if (source.uri.startsWith(settings.baseURL)) {
            imageSource = { headers: {Authorization: 'Bearer ' + accessToken }, uri: source.uri};
            protectedUri = true;
        }
    }
    else if (uri) {
        imageSource = {uri: uri}

        if (uri.startsWith(settings.baseURL)) {
            imageSource = { headers: {Authorization: 'Bearer ' + accessToken }, uri: uri};
            protectedUri = true;
        }
    } else if (source) {
        imageSource = source;
    }

    // A protected image needs the user's token: without one, render nothing.
    if ((accessToken != null && protectedUri == true) || protectedUri == false) {
        return (
            <ExpoImage
                source={imageSource}
                style={style}
                onError={tryAgain}
                {...rest}
            ></ExpoImage>
        );
    }
}

export default Image;


