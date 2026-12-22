import React from 'react';
import { TouchableOpacity } from 'react-native';
import { useTheme } from 'styled-components/native';

import { UserIcon as User } from 'phosphor-react-native/src/icons/User';
import { CaretRightIcon as CaretRight } from 'phosphor-react-native/src/icons/CaretRight';
import { BellSimpleIcon as BellSimple } from 'phosphor-react-native/src/icons/BellSimple';
import { WalletIcon as Wallet } from 'phosphor-react-native/src/icons/Wallet';
import { PasswordIcon as Password } from 'phosphor-react-native/src/icons/Password';
import { PhoneCallIcon as PhoneCall } from 'phosphor-react-native/src/icons/PhoneCall';

import {
    Container,
    ViewProfile,
    ProfileName,
    ViewRight,
    ViewIcon,
} from './styles';

interface IProfile {
    name: string;
    iconLeft?: boolean;
    iconRight?: boolean;
    typeUser?: boolean;
    typeNotification?: boolean;
    typeWalet?: boolean;
    typeLogin?: boolean;
    typeCall?: boolean;
    onPress: () => void;
}

export const Profile = ({
    name,
    iconLeft,
    iconRight,
    typeCall,
    typeLogin,
    typeNotification,
    typeUser,
    typeWalet,
    onPress,
}: IProfile) => {
    const { COLORS } = useTheme();


    return (
        <>
            <Container>
                <ViewProfile>
                    {iconLeft && (
                        <>
                            {typeUser && (
                                <ViewIcon>
                                    <User
                                        size={27}
                                        weight="bold"
                                        color={COLORS.PURPLE_CARD}
                                    />
                                </ViewIcon>
                            )}
                            {typeNotification && (
                                <ViewIcon>
                                    <BellSimple
                                        size={27}
                                        weight="bold"
                                        color={COLORS.PURPLE_CARD}
                                    />
                                </ViewIcon>
                            )}
                            {typeWalet && (
                                <ViewIcon>
                                    <Wallet
                                        size={27}
                                        weight="bold"
                                        color={COLORS.PURPLE_CARD}
                                    />
                                </ViewIcon>
                            )}
                            {typeLogin && (
                                <ViewIcon>
                                    <Password
                                        size={27}
                                        weight="bold"
                                        color={COLORS.PURPLE_CARD}
                                    />
                                </ViewIcon>
                            )}
                            {typeCall && (
                                <ViewIcon>
                                    <PhoneCall
                                        size={27}
                                        weight="bold"
                                        color={COLORS.PURPLE_CARD}
                                    />
                                </ViewIcon>
                            )}
                        </>
                    )}
                    <ViewRight>
                        <ProfileName>{name}</ProfileName>
                        <TouchableOpacity onPress={onPress}>
                            <CaretRight
                                size={23}
                                weight="bold"
                                color={COLORS.PURPLE_CARD}
                            />
                        </TouchableOpacity>
                    </ViewRight>
                </ViewProfile>
            </Container>
        </>
    )
}