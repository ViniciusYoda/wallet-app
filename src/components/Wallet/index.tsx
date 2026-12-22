import { Pressable, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { displayDate, money, type Entry } from '../../utils/finance';
import theme from '../../styles/theme';
import * as S from './styles';

export function PageTitle({ title }: { title: string }) {
    return (
        <S.Row>
            <S.IconButton accessibilityRole="button" accessibilityLabel="Voltar"
                onPress={() => router.canGoBack() ? router.back() : router.replace('/')}>
                <Ionicons name="chevron-back" size={22} color={theme.COLORS.PURPLE_CARD} />
            </S.IconButton>
            <S.Title style={{ flex: 1, fontSize: 19 }}>{title}</S.Title>
        </S.Row>
    );
}

export function EntryRow({ entry, onRemove }: { entry: Entry; onRemove?: () => void }) {
    const income = entry.cents > 0;
    const color = income ? S.colors.income : S.colors.expense;
    return (
        <S.Item>
            <S.Badge style={{ backgroundColor: income ? '#E5F7F1' : '#FFEEF0' }}>
                <Ionicons name={income ? 'arrow-down' : 'arrow-up'} size={21} color={color} />
            </S.Badge>
            <View style={{ flex: 1 }}>
                <S.Label numberOfLines={1}>{entry.description}</S.Label>
                <S.Hint>{entry.category} · {displayDate(entry.date)}</S.Hint>
            </View>
            <S.Label style={{ color, maxWidth: '43%' }}>{income ? '+' : '−'} {money(Math.abs(entry.cents))}</S.Label>
            {onRemove && (
                <Pressable accessibilityLabel={'Excluir ' + entry.description} accessibilityRole="button" hitSlop={10} onPress={onRemove}>
                    <Ionicons name="trash-outline" size={19} color={S.colors.muted} />
                </Pressable>
            )}
        </S.Item>
    );
}

export function EmptyEntries() {
    return (
        <S.Panel>
            <S.Label>Nenhum lançamento por aqui</S.Label>
            <S.Hint>Registre uma receita ou despesa para acompanhar seu saldo.</S.Hint>
            <Pressable accessibilityRole="button" onPress={() => router.push('/lancamento')}>
                <S.LinkText>Adicionar lançamento</S.LinkText>
            </Pressable>
        </S.Panel>
    );
}
