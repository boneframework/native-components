import React from 'react';
import {StyleSheet, View} from "react-native";
import RNDateTimePicker from "@react-native-community/datetimepicker";

type DateTimePickerProps = React.ComponentProps<typeof RNDateTimePicker>;

function DateTimePicker({ ...props }: DateTimePickerProps) {

    return (
        <RNDateTimePicker {...props} />
    );
}

export default DateTimePicker;
