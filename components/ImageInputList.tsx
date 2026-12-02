import React, {useRef} from 'react';
import {FlatList, Image, ScrollView, StyleSheet, TouchableWithoutFeedback, View} from "react-native";
import ImageInput from "./ImageInput";

interface ImageInputListProps {
    imageUris?: string[];
    onAddImage: (uri: string) => void;
    onRemoveImage: (uri: string) => void;
}

function ImageInputList({imageUris = [], onAddImage, onRemoveImage}: ImageInputListProps) {
    const scrollView = useRef<ScrollView>(null);

    return <View>
        <ScrollView ref={scrollView} horizontal onContentSizeChange={ () => scrollView.current?.scrollToEnd() } >
            <View style={styles.container}>
                { imageUris.map( uri => (
                    <View key={uri} style={styles.image}>
                        <ImageInput imageUri={uri} onChangeImage={ () => onRemoveImage(uri)} />
                    </View>
                )) }
                <ImageInput onChangeImage={ uri => uri && onAddImage(uri) } />
            </View>
        </ScrollView>
    </View>;
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row'
    },
    image: {
        marginRight: 5
    },
    list: {
        backgroundColor: 'yellow'
    }
})

export default ImageInputList;
