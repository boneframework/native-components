import React from 'react';
import {StyleSheet, View} from "react-native";
import * as Yup from "yup";
import { FormikConfig } from "formik";
import { ImageProps } from "expo-image";

import {ErrorMessage, Form, FormField, SubmitButton} from "../components/forms";
import Image from "../components/Image";

const validationSchema = Yup.object().shape({
    password: Yup.string().required().min(4).label('Password'),
    confirm: Yup.string().required().oneOf([Yup.ref('password')], 'Passwords must match').label('Confirm')
});

export type SetPasswordValues = {
    password: string;
    confirm: string;
};

interface SetPasswordScreenProps {
    submitCallback: FormikConfig<SetPasswordValues>['onSubmit'];
    error?: string | null;
    logosource?: ImageProps['source'];
}

function SetPasswordScreen({submitCallback, error, logosource}: SetPasswordScreenProps) {
    const logo = logosource || require('../assets/logo.png');


    return(
        <View style={styles.container}>
            <Image style={styles.logo} source={logo} />
            <Form
                initialValues={{ password: '', confirm: ''} as SetPasswordValues}
                onSubmit={submitCallback}
                validationSchema={validationSchema}
            >
                <ErrorMessage error={error ?? undefined} visible={!!error} />
                <FormField
                    name="password"
                    autoCapitalize="none"
                    autoCorrect={false}
                    icon="lock"
                    placeholder="Password"
                    secureTextEntry
                    textContentType="password"
                />
                <FormField
                    name="confirm"
                    autoCapitalize="none"
                    autoCorrect={false}
                    icon="lock"
                    placeholder="Confirm password"
                    secureTextEntry
                    textContentType="password"
                />
                <SubmitButton color="primary" title="Set Password" />
            </Form>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20
    },
    logo: {
        width: 150,
        height: 105,
        alignSelf: "center",
        marginTop: 50,
        marginBottom: 20,
    },
})

export default SetPasswordScreen;
