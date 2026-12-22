import React from "react";
import { Fontisto } from '@expo/vector-icons';
import { PressableProps } from "react-native";

import { Button, IconFacebook, Title } from "./styles";

interface Props extends PressableProps {
    title: string;
    iconName: React.ComponentProps<typeof Fontisto>["name"]
}

const ButtonSocial: React.FC<Props> = ({ title, iconName,...rest }) => {
    return (
        <Button {...rest}>
            <IconFacebook name={iconName} />
            <Title>{title}</Title>
        </Button>
    );
};

export { ButtonSocial };