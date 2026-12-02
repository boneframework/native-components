import {Context, createContext} from 'react';

type ThemeColors = {
    primary: string;
    secondary: string;
    black: string;
    white: string;
    light: string;
    whitish: string;
    medium: string;
    darkish: string;
    dark: string;
    danger: string;
    bgGradient: string[];
};

// A colour's name, for props like Button's color (bgGradient is a list).
type ColorName = Exclude<keyof ThemeColors, 'bgGradient'>;

type ThemeColorsProp = {
    colors: ThemeColors
};

const defaultTheme: ThemeColorsProp = {
    colors: {
        primary: '#fc5c65',
        secondary: '#4ecdc4',
        black: '#000',
        white: '#fff',
        light: '#f0f4f4',
        whitish: '#ddd',
        medium: '#999',
        darkish: '#333',
        dark: '#222',
        danger: '#ff5200',
        bgGradient: ['#001C50', '#003698']
    }
};

const ThemeContext: Context<ThemeColors> = createContext<ThemeColors>(defaultTheme.colors);

export default ThemeContext;
export { defaultTheme };
export type { ColorName, ThemeColors, ThemeColorsProp };

