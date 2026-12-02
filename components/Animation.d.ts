// Types for the platform files Animation.native.tsx and Animation.web.tsx.
import { ComponentType } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { LottieViewProps } from 'lottie-react-native';

export interface AnimationProps {
    source: NonNullable<LottieViewProps['source']>;
    style?: StyleProp<ViewStyle>;
    onAnimationFinish?: () => void;
    autoPlay?: boolean;
    loop?: boolean;
    speed?: number;
}

declare const Animation: ComponentType<AnimationProps>;
export default Animation;
