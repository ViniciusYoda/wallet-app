import React from 'react';
import { TouchableOpacity } from 'react-native';
import { useTheme } from 'styled-components/native';
import { SignOutIcon as SignOut } from 'phosphor-react-native/src/icons/SignOut';
import { router } from 'expo-router';

import { Header } from '../../../components/Header';
import { Profile } from '../../../components/Profile';
import {
    Container,
    ViewFooter,
    TitleFooter,
    ViewIconButton
} from './styles';

export const Settings = () => {
    const { COLORS } = useTheme();

    const handleGoPerfilUser = () => {
        router.navigate('/perfil');
    }

    return (
        <>
            <Header appName='Configuração' />
            <Container>

                <Profile
                    iconLeft
                    typeUser
                    name='Perfil do Usuário'
                    onPress={handleGoPerfilUser}
                />

                <Profile
                    iconLeft
                    typeNotification
                    name='Notificações'
                    onPress={() => router.navigate('/notificacao')}
                />

                <Profile
                    iconLeft
                    typeWalet
                    name='Minha Carteira'
                    onPress={() => router.navigate('/')}
                />

                <Profile
                    iconLeft
                    typeLogin
                    name='Configuração Login'
                    onPress={() => { }}
                />

                <Profile
                    iconLeft
                    typeCall
                    name='Central Serviços'
                    onPress={() => { }}
                />

                <ViewFooter>
                    <TouchableOpacity accessibilityRole="button" accessibilityLabel="Sair da Wallet" onPress={() => router.replace('/login')}>
                        <ViewIconButton>
                            <SignOut
                                size={36}
                                weight="light"
                                color={COLORS.PURPLE_CARD}
                            />
                        </ViewIconButton>
                    </TouchableOpacity>
                    <TitleFooter>Sair da Wallet</TitleFooter>
                </ViewFooter>
            </Container>
        </>
    )
}