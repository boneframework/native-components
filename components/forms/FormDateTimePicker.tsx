import { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import React from 'react';
import {StyleSheet} from "react-native";
import {Field, FormikValues, useFormikContext} from "formik";

import DateTimePicker from "../DateTimePicker";
import useStyle from "../../hooks/useStyle";

interface FormDateTimePickerProps {
    name: string;
}

function FormDateTimePicker ({...props}: FormDateTimePickerProps) {

    const { values, setFieldValue } = useFormikContext<FormikValues>();
    const style = useStyle();

    const styles = StyleSheet.create({
        picker: {
            flex: 1,
            width: '50%',
            backgroundColor: style.backgroundColor,
            borderRadius: 25,
            flexDirection: 'row',
            padding: 15,
            marginVertical: 10,
            marginHorizontal: 10,
        }
    });

    return <Field style={styles.picker} component={DateTimePicker}  value={values[props.name]} {...props}  onChange={(event: DateTimePickerEvent, value?: Date) => {
        // Dismissing the Android dialog gives no date: keep the old value.
        if (value) {
            setFieldValue(props.name, new Date(value));
        }
    }} />
}

export default FormDateTimePicker;
