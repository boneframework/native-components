import React from 'react';
import {Formik, FormikConfig, FormikValues} from "formik";
import {View} from "react-native";

interface FormProps<Values extends FormikValues> {
    initialValues: Values;
    onSubmit: FormikConfig<Values>['onSubmit'];
    validationSchema?: FormikConfig<Values>['validationSchema'];
    children?: React.ReactNode;
}

function Form<Values extends FormikValues>({initialValues, onSubmit, validationSchema, children}: FormProps<Values>) {
    return (
        <Formik
            initialValues={initialValues}
            onSubmit={onSubmit}
            validationSchema={validationSchema}
        >
            {() => (
                <View>
                    {children}
                </View>
            )}
        </Formik>
    );
}

export default Form;
