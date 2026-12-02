import React from 'react';
import { AppleMaps, GoogleMaps } from 'expo-maps';
import {Platform, StyleSheet, Text, View} from "react-native";

import { MapScreenProps } from "./MapScreen";

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        width: '100%',
        height: '100%',
    },
});

function MapScreen(props: MapScreenProps) {

    // expo-maps views don't render React children (the web map does).
    const {children, ...mapProps} = props;

    if (Platform.OS === 'ios') {
        return <View style={styles.container}><AppleMaps.View style={styles.map} {...mapProps} /></View>;
    } 
    
    if (Platform.OS === 'android') {
        return <View style={styles.container}><GoogleMaps.View style={styles.map} {...mapProps} /></View>;
    }
}


export default MapScreen;
