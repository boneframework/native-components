import React from 'react';
import { ImageBackground, ImageBackgroundProps } from "expo-image";
import { LinearGradient, LinearGradientProps } from 'expo-linear-gradient';
import { StyleProp, ViewStyle } from 'react-native';

interface BackgroundProps {
    children?: React.ReactNode;
    imageSource?: ImageBackgroundProps['source'] | null;
    gradientColors?: readonly string[] | null;
    blurRadius?: number;
    style?: StyleProp<ViewStyle>;
}

function Background({children, imageSource =  null, gradientColors  = null, blurRadius= 10, ...rest}: BackgroundProps) {
    if (imageSource === null && gradientColors === null) {
        return;
    }

    if (imageSource !== null) {
        return <ImageBackground source={imageSource} blurRadius={blurRadius} {...rest}>
            { children }
        </ImageBackground>
    }

    if (gradientColors === null) {
        return;
    }

    // LinearGradient's type wants at least two colours.
    return <LinearGradient colors={gradientColors as LinearGradientProps['colors']} {...rest}>
        { children }
    </LinearGradient>
}

export default Background;
