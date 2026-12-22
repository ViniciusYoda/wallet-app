import { styled } from 'styled-components/native';
import { Label } from '../../../components/Wallet/styles';

export const Card = styled.View`
    background-color: ${({ theme }) => theme.COLORS.PURPLE_CARD};
    border-radius: 28px;
    padding: 22px;
    margin: 18px 0 22px;
    overflow: hidden;
`;
export const Ring = styled.View`
    position: absolute;
    width: 218px;
    height: 218px;
    border-radius: 109px;
    border: 24px solid #6E34B8;
    top: -102px;
    right: -64px;
`;
export const CardText = styled(Label)`
    font-size: 13px;
    color: #F6EFFF;
`;
export const Balance = styled.Text`
    color: white;
    font-family: ${({ theme }) => theme.FONTS.POPPINSBOLD};
    font-size: 32px;
    margin: 5px 0 18px;
`;
export const Totals = styled.View`
    flex-direction: row;
    gap: 12px;
    padding-top: 16px;
    border-top-width: 1px;
    border-top-color: #8152B8;
`;
export const Action = styled.Pressable`
    flex: 1;
    gap: 8px;
    align-items: center;
`;
