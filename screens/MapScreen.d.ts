// Types for the platform files MapScreen.native.tsx and MapScreen.web.tsx.
import { ComponentType, ReactNode } from 'react';
import { AppleMaps, GoogleMaps } from 'expo-maps';

// Passed on to the native map view (Apple Maps on iOS, Google Maps on
// Android); only the web map renders children.
export type MapScreenProps = Omit<AppleMaps.MapProps, 'ref'> & Omit<GoogleMaps.MapProps, 'ref'> & {
    children?: ReactNode;
};

declare const MapScreen: ComponentType<MapScreenProps>;
export default MapScreen;
