import { styled } from 'styled-components/native';

export const Field = styled.TextInput`
    background-color: #F6F4FA;
    font-family: ${({ theme }) => theme.FONTS.POPPINSREGULAR};
    color: ${({ theme }) => theme.COLORS.PURPLE_TEXT};
    padding: 12px 16px;
    min-height: 52px;
    border-radius: 14px;
    font-size: 16px;
`;
export const Options = styled.View`
    flex-direction: row;
    flex-wrap: wrap;
    gap: 8px;
`;
export const Choice = styled.Pressable<{ $active: boolean }>`
    border-radius: 14px;
    min-height: 44px;
    align-items: center;
    justify-content: center;
    padding: 8px 14px;
    background-color: ${({ $active, theme }) => $active ? theme.COLORS.PURPLE_CARD : '#F5F1FC'};
`;
