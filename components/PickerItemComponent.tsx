import React from 'react';
import {StyleSheet, View} from "react-native";

import { PickerItemProps } from "./PickerItem";

function PickerItemComponent({item, onPress}: PickerItemProps) {
    return <View style={styles.container}></View>;
}

const styles = StyleSheet.create({
    container: {

    }
})

export default PickerItemComponent;
