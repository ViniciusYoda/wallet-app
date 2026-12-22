import React from "react";
import { ScrollView } from "react-native";
import { router } from 'expo-router';

import Input from "../../../components/Input/Input";
import { ButtonSocial } from "../../../components/ButtonSocial/ButtonSocial";
import { ButtonPersonalizado } from "../../../components/ButtonPersonalizado";
import { ButtonSocialGoogle } from "../../../components/ButtonSocialGoogle/ButtonSocialGoogle";
import {
    Container,
    ContentHeader,
    ContentBody,
    ContentFooter,
    Title,
    Description,
    ViewButton,
    ButtonSignUp,
    TitleButtonSignUp1,
    TitleButtonSingUp2,
    ContentForgotPassword,
    ContentButtonForgotPassword,
    ContentTitleForgotPassword,
} from "./styles";

export const Login = () => {
    const handleCadastro = () => {
        router.navigate('/cadastro');
    }

    const handleRecuperarSenha = () => {
        router.navigate('/recuperar-senha');
    }

    return (
        <Container>
            <ScrollView showsVerticalScrollIndicator={false}>
                <ContentHeader>
                    <Title> Seja bem vindo(a) {"\n"} a App Carteira</Title>
                    <Description>Entrar com redes sociais</Description>
                    <ViewButton>
                        <ButtonSocialGoogle title="Google" />
                        <ButtonSocial iconName="facebook" title="Facebook" />
                    </ViewButton>
                </ContentHeader>
                <ContentBody>
                    <Input
                        LeftIcon
                        iconSize={25}
                        autoCorrect={false}
                        autoCapitalize="none"
                        secureTextEntry={false}
                        iconName="mail-outline"
                        keyboardType="email-address"
                        placeholder="Digite seu e-mail"
                    />
                    <Input
                        LeftIcon
                        RightIcon
                        iconSize={25}
                        secureTextEntry
                        autoCorrect={false}
                        autoCapitalize='none'
                        keyboardType="default"
                        iconName="lock-closed-outline"
                        placeholder="Digite sua senha"
                    />
                    <ContentForgotPassword>
                        <ContentButtonForgotPassword onPress={handleRecuperarSenha}>
                            <ContentTitleForgotPassword>Recuperar Senha</ContentTitleForgotPassword>
                        </ContentButtonForgotPassword>
                    </ContentForgotPassword>
                    <ButtonPersonalizado
                        title="Entrar em modo demonstração"
                        variant="primary"
                        onPress={() => router.replace('/')}
                        style={{ marginBottom: 20 }}
                    />


                    <ContentFooter>
                        <ButtonSignUp onPress={handleCadastro}>
                            <TitleButtonSignUp1>Não tem cadastro ainda?</TitleButtonSignUp1>
                            <TitleButtonSingUp2>Cadastre-se</TitleButtonSingUp2>
                        </ButtonSignUp>
                    </ContentFooter>
                </ContentBody>
            </ScrollView>
        </Container>
    );
};