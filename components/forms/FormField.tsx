import React from 'react';
import {FormikValues, useFormikContext} from "formik";
import {StyleSheet, View} from "react-native";

import TextInput, { TextInputProps } from "../TextInput";
import ErrorMessage from "./ErrorMessage";
import useStyle from "../../hooks/useStyle";

interface FormFieldProps extends TextInputProps {
    name: string;
}

function FormField({name, width,  ...otherProps}: FormFieldProps) {
    const {setFieldTouched, handleChange, errors, values, touched} = useFormikContext<FormikValues>();

    return (
        <View>
            <TextInput
                onChangeText={handleChange(name)}
                onBlur={() => setFieldTouched(name)}
                value={values[name]}
                width={width}
                {...otherProps}
            />
            <ErrorMessage error={errors[name]} visible={touched[name]}/>
        </View>
    );
}

export default FormField;
