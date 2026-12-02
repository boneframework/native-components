import AsyncStorage from "@react-native-async-storage/async-storage";
import * as React from 'react';
import { Platform } from 'react-native';

type UseStateHook<T> = [[boolean, T | null], (value: T | null) => void];

function useAsyncState<T>(
    initialValue: [boolean, T | null] = [true, null],
): UseStateHook<T> {
    return React.useReducer(
        (state: [boolean, T | null], action: T | null = null): [boolean, T | null] => [false, action],
        initialValue
    ) as UseStateHook<T>;
}



type StoredValue = string | object;

export async function setStorageItemAsync(key: string, value: StoredValue | null) {
    if (typeof value === 'object') {
        value = JSON.stringify(value);
    }

    if (Platform.OS === 'web') {
        try {
            if (value === null) {
                localStorage.removeItem(key);
            } else {
                localStorage.setItem(key, value);
            }
        } catch (e) {
            console.error('Local storage is unavailable:', e);
        }
    } else {
        if (value == null) {
            await AsyncStorage.removeItem(key);
        } else {
            await AsyncStorage.setItem(key, value);
        }
    }
}

// Values that were stored as JSON come back parsed, so T can be an object type.
export function useStorageState<T extends StoredValue = string>(key: string): UseStateHook<T> {
    const isJson = (value: string) => {
        try {
            const result = JSON.parse(value);
            const type = Object.prototype.toString.call(result);
            return type === '[object Object]'
                || type === '[object Array]';
        } catch (err) {
            return false;
        }
    }
    const parse = (value: string | null): T | null => {
        return (value !== null && isJson(value) ? JSON.parse(value) : value) as T | null;
    }
    // Public
    const [state, setState] = useAsyncState<T>();
    // Get

    React.useEffect(() => {
        if (Platform.OS === 'web') {
            try {
                if (typeof localStorage !== 'undefined') {
                    setState(parse(localStorage.getItem(key)));
                }
            } catch (e) {
                console.error('Local storage is unavailable:', e);
            }
        } else {
            AsyncStorage.getItem(key).then(value => {
                setState(parse(value));
            });
        }
    }, [key]);


    // Set
    const setValue = React.useCallback(
        (value: T | null) => {
            setState(value);
            setStorageItemAsync(key, value);
        },
        [key]
    );

    return [state, setValue];
}
