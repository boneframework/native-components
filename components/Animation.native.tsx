import React, {useRef} from 'react';
// import { DotLottie } from '@lottiefiles/dotlottie-react-native';
import LottieView from "lottie-react-native";

import { AnimationProps } from "./Animation";

function Animation({source, style  = {}, onAnimationFinish = () => {}, autoPlay = true, loop = true, speed = 1.5}: AnimationProps) {
    
    const lottieRef = useRef<LottieView>(null);


    return(
        <LottieView
            source={source}
            autoPlay={autoPlay}
            loop={loop}
            style={style}
            speed={speed}
            onAnimationFinish={onAnimationFinish}
            ref={lottieRef}
        />
    );
}

export default Animation;
