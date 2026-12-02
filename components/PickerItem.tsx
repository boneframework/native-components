import React from 'react';
import {StyleSheet, TouchableOpacity, View} from "react-native";

import Text from './Text';

export interface PickerOption {
    label: string;
    value: string | number;
}

export interface PickerItemProps<T extends PickerOption = PickerOption> {
    item: T;
    label?: string;
    onPress: () => void;
}

function PickerItem({ item, onPress }: PickerItemProps) {
    return (
        <TouchableOpacity onPress={onPress}>
            <Text style={styles.text}>{item.label}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    text: {
        padding: 20
    }
});

export default PickerItem;
