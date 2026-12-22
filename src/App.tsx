import React from "react";
import { StatusBar } from "expo-status-bar";
import { ThemeProvider } from "styled-components/native";
import { ActivityIndicator } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

import {
    useFonts,
    Poppins_300Light,
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_700Bold,
    Poppins_800ExtraBold,
} from "@expo-google-fonts/poppins";

import { DMSans_400Regular } from "@expo-google-fonts/dm-sans";
import { DMSerifDisplay_400Regular } from "@expo-google-fonts/dm-serif-display";

import theme from "./styles/theme";
import { Routes } from './routes'
import { WalletProvider } from './hooks/useWallet';

export const App = () => {
    const [fontsLoaded] = useFonts({
        Poppins_300Light,
        Poppins_400Regular,
        Poppins_500Medium,
        Poppins_700Bold,
        Poppins_800ExtraBold,
        DMSans_400Regular,
        DMSerifDisplay_400Regular,
    });

    if (!fontsLoaded) {
        return <ActivityIndicator />;
    }

    return (
        <ThemeProvider theme={theme}>
            <StatusBar style="dark" />
            <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: theme.COLORS.WHITE }}>
                <WalletProvider>
                    <Routes />
                </WalletProvider>
            </SafeAreaView>
        </ThemeProvider>
    );
};
