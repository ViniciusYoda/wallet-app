import 'styled-components/native';
import type theme from './theme';

declare module 'styled-components/native' {
    export interface DefaultTheme {
        COLORS: typeof theme.COLORS;
        FONTS: typeof theme.FONTS;
    }
}
