import React from 'react';
import {View} from "react-native";

import Picker, { PickerProps } from '../Picker'
import { PickerOption } from '../PickerItem'
import ErrorMessage from "./ErrorMessage";
import {FormikValues, useFormikContext} from "formik";

interface FormPickerProps<T extends PickerOption> extends Omit<PickerProps<T>, 'onSelectItem' | 'selectedItem'> {
    name: string;
}

function FormPicker<T extends PickerOption>({items, name, PickerItemComponent, placeholder, width, numColumns, ...otherProps}: FormPickerProps<T>) {
    const {setFieldValue, touched, values, errors} = useFormikContext<FormikValues>();

    return (
        <View>
            <Picker
                items={items}
                numColumns={numColumns}
                onSelectItem={(value) => {
                    setFieldValue(name, value);
                }}
                PickerItemComponent={PickerItemComponent}
                placeholder={placeholder}
                selectedItem={values[name]} {...otherProps}
                width={width}
            />
            <ErrorMessage error={errors[name]} visible={touched[name]} />
        </View>
    );
}

export default FormPicker;
