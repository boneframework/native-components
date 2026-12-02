import React from 'react';
import {View, StyleSheet} from "react-native";
import {MaterialCommunityIcons} from "@expo/vector-icons";

export type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

interface IconProps {
    name: IconName;
    size?: number;
    backgroundColor?: string;
    borderRadius?: number;
    iconColor?: string;
}

function Icon({name, size = 40, backgroundColor, borderRadius , iconColor = 'white'}: IconProps) {
    borderRadius = borderRadius ? borderRadius : size /2;

    const styles = StyleSheet.create({
        icon: {
            width: size,
            height: size,
            borderRadius: borderRadius,
            backgroundColor: backgroundColor,
            justifyContent: "center",
            alignItems: "center"
        }
    });

    return (
        <View style={styles.icon}>
            <MaterialCommunityIcons name={name} color={iconColor} size={size / 2} />
        </View>
    );
}



export default Icon;
