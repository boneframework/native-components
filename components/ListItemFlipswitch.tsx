import React from 'react';
import {StyleSheet, View} from "react-native";
import ToggleSwitch from "toggle-switch-react-native";

import Text from '../components/Text'
import useStyle from "../hooks/useStyle";

interface ListItemFlipswitchProps {
    title: string;
    subtitle?: string;
    IconComponent?: React.ReactNode;
    isOn: boolean;
    onColor?: string;
    offColor?: string;
    onToggle?: (isOn: boolean) => void;
}

function ListItemFlipswitch({title, subtitle, IconComponent, isOn, onColor, offColor, onToggle = () => {}}: ListItemFlipswitchProps) {
    const style = useStyle();
    const styles = StyleSheet.create({
        container: {
            flexDirection: 'row',
            alignItems: 'center',
            padding: 15,
            backgroundColor: style.box.backgroundColor
        },
        detailsContainer: {
            flex: 1,
            marginLeft: 10,
            justifyContent: "center"
        },
        image: {
            width: 70,
            height: 70,
            borderRadius: 35,
        },
        title: {
            color: style.text.color,
            fontWeight: "500",
        },
        subtitle: {
            color: style.colors.medium
        }
    });

    onColor = onColor ? onColor : style.flipswitch.onColor
    offColor = offColor ? offColor : style.flipswitch.offColor

    return (
        <View style={styles.container}>
            {IconComponent}
            <View style={styles.detailsContainer}>
                <Text style={styles.title} numberOfLines={1}>{title}</Text>
                {subtitle && <Text numberOfLines={2} style={styles.subtitle}>{subtitle}</Text> }
            </View>
            <ToggleSwitch
                isOn={isOn}
                onColor={onColor}
                offColor={offColor}
                size="large"
                onToggle={onToggle}
            />
        </View>
    );
}

export default ListItemFlipswitch;
