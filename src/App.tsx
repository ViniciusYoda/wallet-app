import React from 'react'
import { StatusBar } from 'expo-status-bar'
import { Stack } from 'expo-router'
import { ThemeProvider } from "styled-components/native"

import {
    useFonts,
    Poppins_300Light,
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_700Bold,
    Poppins_800ExtraBold,
} from "@expo-google-fonts/poppins"

import { DMSans_400Regular, DMSans_700Bold } from '@expo-google-fonts/dm-sans'
import { DMSerifDisplay_400Regular } from '@expo-google-fonts/dm-serif-display'

import COLORS from './styles/theme'
import { DemoSessionProvider, useDemoSession } from './hooks/useDemoSession'

function Routes() {
    const { signedIn } = useDemoSession()

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Protected guard={!signedIn}>
                <Stack.Screen name="index" />
                <Stack.Screen name="register" />
            </Stack.Protected>
            <Stack.Protected guard={signedIn}>
                <Stack.Screen name="home" />
                <Stack.Screen name="add-card" />
            </Stack.Protected>
        </Stack>
    )
}


const App: React.FC = () => {
    const [fontsLoaded] = useFonts({
        Poppins_300Light,
        Poppins_400Regular,
        Poppins_500Medium,
        Poppins_700Bold,
        Poppins_800ExtraBold,
        DMSans_400Regular,
        DMSans_700Bold,
        DMSerifDisplay_400Regular
    })

    if (!fontsLoaded) {
        return null
    }

    return (
        <ThemeProvider theme={COLORS}>
            <StatusBar style="dark" />
            <DemoSessionProvider>
                <Routes />
            </DemoSessionProvider>
        </ThemeProvider>
    )
}

export { App }