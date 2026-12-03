import React from 'react';
import {GestureResponderEvent, StyleSheet, TextStyle, TouchableHighlight, View} from "react-native";
import Swipeable, { SwipeableProps } from 'react-native-gesture-handler/ReanimatedSwipeable';
import { ImageProps } from "expo-image";

import Image from '../components/Image'
import Text from '../components/Text'
import {MaterialCommunityIcons} from "@expo/vector-icons";
import useStyle from "../hooks/useStyle";
import useColors from "../hooks/useColors";

interface ListItemSwipableProps {
    title?: string;
    subtitle?: string | null;
    image?: ImageProps['source'];
    IconComponent?: React.ReactNode;
    onPress?: (event: GestureResponderEvent) => void;
    renderRightActions?: SwipeableProps['renderRightActions'];
    displayCheverons?: boolean;
    titleStyle?: TextStyle;
    subtitleStyle?: TextStyle;
}

function ListItemSwipable({title, subtitle, image, IconComponent, onPress, renderRightActions, displayCheverons, titleStyle, subtitleStyle}: ListItemSwipableProps) {
    const colors = useColors();
    const style = useStyle();

    if (!title && subtitle) {
        title = subtitle;
        subtitle = null;
    }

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
            ...titleStyle
        },
        subtitle: {
            color: colors.medium,
            ...subtitleStyle
        }
    });

    return (
        <Swipeable renderRightActions={renderRightActions}>
            <TouchableHighlight underlayColor={colors.light} onPress={onPress} >
                <View style={styles.container}>
                    { IconComponent }
                    { image && <Image style={styles.image} source={image}></Image> }
                    <View style={styles.detailsContainer}>
                        <Text style={styles.title} numberOfLines={1}>
                            { title }
                        </Text>
                        {subtitle && <Text numberOfLines={2} style={styles.subtitle}>{subtitle}</Text> }
                    </View>
                    { displayCheverons && <MaterialCommunityIcons name={'chevron-right'} size={25} color={colors.medium}/> }
                </View>
            </TouchableHighlight>
        </Swipeable>
    );
}

export default ListItemSwipable;
