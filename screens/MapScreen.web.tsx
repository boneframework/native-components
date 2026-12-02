import React, { useState } from 'react';
import {StyleSheet, Text, View} from "react-native";
import { Map } from 'pigeon-maps';

import { MapScreenProps } from './MapScreen';

function MapScreen(props: MapScreenProps) {
    const [center, setCenter] = useState<[number, number]>([50.879, 4.6997])
    const [zoom, setZoom] = useState(11)

  return (
    <View style={styles.container}>
        <Map 
        defaultCenter={center}
        defaultZoom={zoom}
        center={center} 
        zoom={zoom} 
        onBoundsChanged={({ center, zoom }) => { 
            setCenter(center) 
            setZoom(zoom) 
        }} 
        >
            {props.children}
        </Map>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        width: '100%',
        height: '100%',
    },
});

export default MapScreen;
