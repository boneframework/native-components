import React from 'react';
import {StyleSheet} from "react-native";

import { FormikErrors, FormikTouched, FormikValues } from 'formik';

import Text from '../Text'

interface ErrorMessageProps {
    // A field's entry in Formik's errors/touched: only a plain message is shown.
    error?: FormikErrors<FormikValues>[string];
    visible?: FormikTouched<FormikValues>[string];
}

function ErrorMessage({error, visible}: ErrorMessageProps) {
    if (!visible || !error || typeof error !== 'string') return null;

    return (
        <Text style={styles.error}>{error}</Text>
    );
}

const styles = StyleSheet.create({
    error: {
        color: 'tomato'
    }
});

export default ErrorMessage;
