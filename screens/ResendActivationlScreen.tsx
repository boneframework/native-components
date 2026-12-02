import {GestureResponderEvent, StyleSheet, View} from "react-native";
import { ImageProps } from "expo-image";

import Text from '../components/Text';
import Button from "../components/Button";
import Image from "../components/Image";
import useColors from "@boneframework/native-components/hooks/useColors";


interface ResendActivationScreenProps {
    tokenError?: string;
    submitCallback?: (event: GestureResponderEvent) => void;
    logosource?: ImageProps['source'];
}

function ResendActivationScreen({tokenError, submitCallback, logosource}: ResendActivationScreenProps) {
    const colors = useColors();

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            justifyContent: 'center',
        },
        logo: {
            width: 150,
            height: 105,
            alignSelf: "center",
            marginTop: 50,
            marginBottom: 20,
        },
        resendText: {
            color: colors.white,
            fontSize: 17,
            marginBottom: 20,
            textAlign: 'center'
        },
        tokenError: {
            color: colors.white,
            fontSize: 25,
            marginBottom: 10,
            textAlign: 'center'
        },
    })

    const logo = logosource || require('../assets/logo.png');

    return (
        <View style={styles.container}>
            <Image style={styles.logo} source={logo} />
            <Text style={styles.tokenError}>{tokenError}</Text>
            <Text style={styles.resendText}>You will need a fresh acivation email in order to continue creating your account.</Text>
            <Button color={'primary'} title={'Resend email'} onPress={submitCallback}/>
        </View>
    );
}

export default ResendActivationScreen;


