import React, {useEffect} from 'react';
import {Alert, Image, StyleSheet, TouchableWithoutFeedback, View} from "react-native";

import Icon from './Icon';
import useCamera from '../hooks/useCamera';
import usePhotos from '../hooks/usePhotos';
import useStyle from "../hooks/useStyle";
import useColors from '@boneframework/native-components/hooks/useColors';

type PickerType = 'camera' | 'photos';

interface ImageInputProps {
    imageUri?: string | null;
    onChangeImage: (uri: string | null) => void;
    onCancel?: () => void;
    mode?: PickerType | 'both';
}

function ImageInput({imageUri, onChangeImage, onCancel = () => {}, mode = 'both'}: ImageInputProps) {

    const camera = useCamera();
    const photos = usePhotos();
    const style = useStyle();
    const colors = useColors();

    const styles = StyleSheet.create({
        container: {
            alignItems: 'center',
            backgroundColor: style.formInput.backgroundColor,
            borderRadius: 15,
            justifyContent: 'center',
            height: 100,
            width: 100,
            overflow: 'hidden'
        },
        image: {
            width: '100%',
            height: '100%',
        }
    })

    const handlePress = async () => {
        if (!imageUri) {
            switch (mode) {
                case 'camera':
                    selectImage('camera')
                    break;
                case 'photos':
                    selectImage('photos');
                    break;
                case 'both':
                default:
                    Alert.alert(
                        'Please choose',
                        undefined,
                        [
                            { text: 'Photos', onPress: () => selectImage('photos') },
                            { text: 'Camera', onPress: () => selectImage('camera') },
                            { text: 'Cancel', style: 'cancel' }
                        ]
                    );
            }

        } else {
            Alert.alert('Remove', 'are you sure you want to remove this image?', [
                { text: 'Yes', onPress: () => onChangeImage(null)},
                { text: 'No'},
            ]);
        }
    };

    const selectImage = async (pickerType: PickerType) => {
        try {
            if (pickerType === 'camera') {
                const result = await camera.takePhoto({
                    allowsEditing: true,
                    quality: 0.5
                });
                result.canceled ? onCancel() : onChangeImage(result.assets[0].uri);
            } else {
                const result = await photos.selectImage({
                    quality: 0.5
                });
                result.canceled ? onCancel() : onChangeImage(result.assets[0].uri);
            }

        } catch (error) {
            Alert.alert('Image error', 'Error reading image');
            console.log(error);
        }
    };

    return (
        <TouchableWithoutFeedback onPress={handlePress}>
            <View style={styles.container}>
                {!imageUri ? (
                    <Icon name="camera" size={75} iconColor={colors.medium} />
                ) : (
                    <Image source={{ uri: imageUri }} style={styles.image} />
                )}
            </View>
        </TouchableWithoutFeedback>
    );
}

export default ImageInput;
