import React from "react";
import { PressableProps } from "react-native";

import PngGoogle from "../../assets/google.png";
import { Button, IconeGogle, Title } from "./styles";

interface Props extends PressableProps {
    title: string
}

const ButtonSocialGoogle: React.FC<Props> = ({ title, ...rest }) => {
    return (
        <Button {...rest}>
            <IconeGogle source={PngGoogle} resizeMode="contain" />
            <Title>{title}</Title>
        </Button>
    );
};

export { ButtonSocialGoogle };