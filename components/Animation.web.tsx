import React, {useRef} from 'react';
import Lottie, { LottieRefCurrentProps } from 'lottie-react';

import { AnimationProps } from './Animation';

function Animation({source, style  = {}, onAnimationFinish = () => {}, autoPlay = true, loop = true, speed = 1.5}: AnimationProps) {

    const lottieRef = useRef<LottieRefCurrentProps>(null);

    return(
        <Lottie
            animationData={source}
            autoPlay={autoPlay}
            loop={loop}
            style={style as React.CSSProperties}
            onComplete={onAnimationFinish}
            lottieRef={lottieRef}
            onDOMLoaded={() => lottieRef.current?.setSpeed(speed)}
        />
    );
}

export default Animation;
