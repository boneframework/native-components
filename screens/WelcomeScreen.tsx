import {exchangeCodeAsync, makeRedirectUri, useAuthRequest} from "expo-auth-session";
import React from 'react';
import {GestureResponderEvent, Image, ImageSourcePropType, StyleSheet, Text, View} from "react-native";
import { ImageBackgroundProps } from "expo-image";

import ActivityIndicator from "../components/ActivityIndicator";
import Background from '../components/Background';
import Button from '../components/Button';
import useColors from "@boneframework/native-components/hooks/useColors";

interface WelcomeScreenProps {
    loginOnPress?: (event: GestureResponderEvent) => void;
    registerOnPress?: (event: GestureResponderEvent) => void;
    title?: string;
    isLoading?: boolean;
    logoTopMargin?: number;
    logoWidth?: number;
    logoHeight?: number;
    backgroundSource?: ImageBackgroundProps['source'] | null;
    logoSource?: ImageSourcePropType | null;
}

function WelcomeScreen({
    loginOnPress = () => {},
    registerOnPress = () => {},
    title = 'BONE FRAMEWORK',
    isLoading = false,
    logoTopMargin = 70,
    logoWidth = 150,
    logoHeight = 105,
    backgroundSource = null,
    logoSource = null,
}: WelcomeScreenProps) {
    const colors = useColors();
    const styles = StyleSheet.create({
        background: {
            flex: 1,
            justifyContent: 'flex-end',
            alignItems: 'center',
        },
        logo: {
            width: logoWidth,
            height: logoHeight
        },
        logoContainer: {
            position: 'absolute',
            top: logoTopMargin,
            alignItems: "center"
        },
        buttonContainer: {
            width: "100%",
            padding: 20
        },
        tagline: {
            fontSize: 50,
            fontWeight: 'bold',
            paddingTop: 10,
            color: colors.white,
            textAlign: 'center'
        },
    });

    const background = backgroundSource || require('../assets/background.png');
    const logo = logoSource || require('../assets/logo.png');

    return (
        <Background imageSource={background} blurRadius={10} style={styles.background} gradientColors={colors.bgGradient}>
            <ActivityIndicator visible={isLoading} type={'overlay'} />
            <View style={styles.logoContainer}>
                <Image style={styles.logo} source={logo} />
                <Text style={styles.tagline}>{ title }</Text>
            </View>
            <View style={styles.buttonContainer}>
                <Button title="login" color="primary" onPress={loginOnPress} ></Button>
                <Button title="register" color="secondary" onPress={registerOnPress}></Button>
            </View>
        </Background>
    );
}


export default WelcomeScreen;
