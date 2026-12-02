import React from 'react';
import {View, StyleSheet, TouchableOpacity, GestureResponderEvent} from "react-native";

import Text from '../components/Text'
import Icon, { IconName } from '../components/Icon'
import { PickerOption } from './PickerItem'
import useStyle from "../hooks/useStyle";

export interface Category extends PickerOption {
    backgroundColor?: string;
    icon: IconName;
}

interface CategoryPickerItemProps {
    item: Category;
    onPress?: (event: GestureResponderEvent) => void;
    label?: string;
}

function CategoryPickerItem({item, onPress}: CategoryPickerItemProps) {
    const style = useStyle();

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            paddingHorizontal: 20,
            paddingVertical: 15,
            alignItems: 'center',
            justifyContent: 'center'
        },
        label: {
            paddingTop: 5,
            textAlign: 'center',
            color: style.text.color
        }
    })

    return <TouchableOpacity onPress={onPress} style={styles.container}>
        <Icon backgroundColor={item.backgroundColor} name={item.icon} size={80}/>
        <Text style={styles.label}>{item.label}</Text>
    </TouchableOpacity>;
}
export default CategoryPickerItem;
