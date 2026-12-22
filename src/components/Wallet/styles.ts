import { styled } from 'styled-components/native';

export const colors = { income: '#08775B', expense: '#C04454', muted: '#70697E', line: '#EEEAF4' };

export const Row = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`;
export const Title = styled.Text`
    font-family: ${({ theme }) => theme.FONTS.POPPINSBOLD};
    color: ${({ theme }) => theme.COLORS.PURPLE_TEXT};
    font-size: 22px;
`;
export const Label = styled.Text`
    font-family: ${({ theme }) => theme.FONTS.POPPINSMEDIUM};
    color: ${({ theme }) => theme.COLORS.PURPLE_TEXT};
    font-size: 14px;
`;
export const Hint = styled.Text`
    font-family: ${({ theme }) => theme.FONTS.POPPINSREGULAR};
    color: ${colors.muted};
    font-size: 12px;
`;
export const LinkText = styled(Label)`
    color: ${({ theme }) => theme.COLORS.PURPLE_CARD};
    font-size: 13px;
`;
export const Panel = styled.View`
    border-radius: 20px;
    padding: 18px;
    border: 1px solid #EEEAF4;
    gap: 14px;
`;
export const IconButton = styled.Pressable`
    width: 44px;
    height: 44px;
    border-radius: 16px;
    background-color: #F5F1FC;
    justify-content: center;
    align-items: center;
`;
export const Section = styled(Row)`
    margin-top: 26px;
    margin-bottom: 10px;
`;
export const Item = styled(Row)`
    padding: 13px 0;
    border-bottom-width: 1px;
    border-bottom-color: #F1EEF6;
`;
export const Badge = styled.View`
    width: 42px;
    height: 42px;
    border-radius: 15px;
    align-items: center;
    justify-content: center;
`;
