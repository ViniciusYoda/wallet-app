import { styled } from 'styled-components/native';

export const Container = styled.View``;

export const ViewProfile = styled.View`
    flex-direction: row;
    align-items: center;
    padding: 5px 15px;
    margin-top: 15px;
`;

export const ViewIcon = styled.View`
    box-shadow: 0px 1px 1px rgba(0, 0, 0, 0.3);
    elevation: 3;
    width: 50px;
    height: 50px;
    align-items: center;
    justify-content: center;
    border-radius: 30px;
    background-color: ${({ theme }) => theme.COLORS.WHITE};
`;

export const ViewRight = styled.View`
    flex: 1;
    margin-left: 15px;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
`;

export const ProfileName = styled.Text`
    font-size: 18px;
    justify-content: space-between;
    color: ${({ theme }) => theme.COLORS.PURPLE_CARD};
    font-family: ${({ theme }) => theme.FONTS.POPPINSMEDIUM};
`;