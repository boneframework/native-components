import React from 'react';
import {GestureResponderEvent, StyleSheet, TouchableOpacity, View, ViewStyle} from "react-native";
import {MaterialCommunityIcons} from "@expo/vector-icons";

import useColors from "../hooks/useColors";
import { IconName } from "./Icon";

interface RoundIconButtonProps {
    icon: IconName;
    onPress?: (event: GestureResponderEvent) => void;
    style?: ViewStyle;
}

function RoundIconButton({ icon, onPress = () => {}, style }: RoundIconButtonProps) {
    const colors = useColors();
    const styles = StyleSheet.create({
        container: {
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.primary,
            borderColor: colors.white,
            borderWidth: 5,
            borderRadius: 40,
            height: 80,
            width: 80,
            bottom: 25
        },
        icon: {
            color: colors.white
        }
    })
    const combinedStyle =  { ...styles.container, ...style };

    return (
        <TouchableOpacity onPress={ onPress } >
            <View style={combinedStyle}>
                <MaterialCommunityIcons style={styles.icon} name={icon} size={40}/>
            </View>
        </TouchableOpacity>
    );
}

export default RoundIconButton;
