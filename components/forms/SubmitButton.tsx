import React from 'react';

import Button, { ButtonProps } from "../Button";
import {useFormikContext} from "formik";

type SubmitButtonProps = Omit<ButtonProps, 'onPress'>;

function SubmitButton({title, ...otherProps}: SubmitButtonProps) {
    const {handleSubmit} = useFormikContext();

    return (
        <Button color="primary" title={title} onPress={() => handleSubmit()} {...otherProps} />
    );
}

export default SubmitButton;
