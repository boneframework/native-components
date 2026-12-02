import React from 'react';
import {Modal, StyleSheet, View} from "react-native";
import * as Progress from 'react-native-progress';

import Animation, { AnimationProps } from "../components/Animation";
import useColors from "../hooks/useColors";

interface UploadScreenProps {
    onDone?: () => void;
    progress?: number;
    visible?: boolean;
    animationSource?: AnimationProps['source'];
}

function UploadScreen({onDone, progress = 0, visible = false, animationSource}: UploadScreenProps) {
    const colors = useColors();
    const source = animationSource || require('../assets/animations/done.json');

    return (
        <Modal visible={visible}>
            <View style={styles.container}>
                { progress < 1
                    ? <Progress.Bar color={colors.primary} progress={progress} width={200}/>
                    : <Animation
                        autoPlay={true}
                        loop={false}
                        onAnimationFinish={onDone}
                        source={source}
                        style={styles.animation}
                    />
                }
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        flex: 1,
        justifyContent: "center",
    },
    animation: {
        width: 150,
    },
})

export default UploadScreen;
