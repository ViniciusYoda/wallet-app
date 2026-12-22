import React from 'react';
import { useTheme } from 'styled-components/native';
import { CaretCircleLeftIcon as CaretCircleLeft } from 'phosphor-react-native/src/icons/CaretCircleLeft';
import { router } from 'expo-router';

import { Container } from './styles';

export const GoBack = () => {
    const { COLORS } = useTheme();

    return (
        <Container onPress={() => router.canGoBack() ? router.back() : router.replace('/')}>
            <CaretCircleLeft
                size={40}
                weight='light'
                color={COLORS.GRAY2}
            />
        </Container>
    )
}