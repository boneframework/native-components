import React from 'react';
import {GestureResponderEvent, StyleSheet, TouchableWithoutFeedback, View} from "react-native";
import Image from './Image';

import Text from './Text'
import useStyle from "../hooks/useStyle";

interface CardProps {
    title: string;
    subtitle?: string;
    imageUrl: string;
    onPress?: (event: GestureResponderEvent) => void;
    // Not used: expo-image has no preview prop, so it was never shown.
    thumbnailUrl?: string;
}

function Card({title, subtitle, imageUrl, onPress}: CardProps) {
    const style = useStyle();
    const styles = StyleSheet.create({
        card: {
            borderRadius: 15,
            backgroundColor: style.box.backgroundColor,
            marginBottom: 20,
            overflow: "hidden"
        },
        image: {
            width: '100%',
            height: 200,
        },
        detailsContainer: {
            padding: 20,
        },
        title: {
          color: style.text.color
        },
        subtitle: {
            color: style.errorText.color
        }
    });

    return (
        <TouchableWithoutFeedback onPress={onPress} >
            <View style={styles.card}>
                <Image
                    style={styles.image}
                    uri={imageUrl}
                />
                <View style={styles.detailsContainer}>
                    <Text style={styles.title} numberOfLines={1}>
                        {title}
                    </Text>
                    <Text style={styles.subtitle} numberOfLines={5}>
                        {subtitle}
                    </Text>
                </View>
            </View>
        </TouchableWithoutFeedback>
    );
}

export default Card;
