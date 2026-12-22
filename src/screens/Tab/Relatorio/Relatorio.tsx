import { useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useWallet } from '../../../hooks/useWallet';
import { money, summarize, today } from '../../../utils/finance';
import { Title, Hint, Label, Row, Section, Panel, IconButton, LinkText, colors } from '../../../components/Wallet/styles';
import { Track, Fill } from './styles';

const months = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

function Bar({ label, amount, scale, color }: { label: string; amount: number; scale: number; color: string }) {
    return (
        <View style={{ gap: 6 }}>
            <Row>
                <Label style={{ flex: 1 }}>{label}</Label>
                <Label>{money(amount)}</Label>
            </Row>
            <Track>
                <Fill style={{ backgroundColor: color, width: `${scale ? amount / scale * 100 : 0}%` }} />
            </Track>
        </View>
    );
}

export function Relatorio() {
    const { entries } = useWallet();
    const [offset, setOffset] = useState(0);
    const now = new Date();
    const month = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    const prefix = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}`;
    const { income, expenses, balance, spending } = useMemo(
        () => summarize(entries.filter(entry => entry.date.startsWith(prefix))), [entries, prefix]
    );
    const max = Math.max(income, expenses);
    const first = (entries[entries.length - 1]?.date ?? today()).slice(0, 7);
    const atStart = prefix <= first;

    return (
        <ScrollView contentContainerStyle={{ padding: 22, width: '100%', maxWidth: 600, alignSelf: 'center' }}>
            <Title>Relatório</Title>
            <Section>
                <IconButton accessibilityLabel="Mês anterior" accessibilityRole="button" disabled={atStart}
                    onPress={() => setOffset(offset - 1)}>
                    <Ionicons name="chevron-back" size={20} color={atStart ? '#BAB3C6' : '#5B259F'} />
                </IconButton>
                <Label>{months[month.getMonth()]} de {month.getFullYear()}</Label>
                <IconButton accessibilityLabel="Próximo mês" accessibilityRole="button" disabled={!offset}
                    onPress={() => setOffset(offset + 1)}>
                    <Ionicons name="chevron-forward" size={20} color={!offset ? '#BAB3C6' : '#5B259F'} />
                </IconButton>
            </Section>
            <Panel>
                <View>
                    <Hint>Resultado do mês</Hint>
                    <Title style={{ color: balance < 0 ? colors.expense : '#5B259F' }}>{money(balance)}</Title>
                </View>
                <Bar label="Receitas" amount={income} scale={max} color={colors.income} />
                <Bar label="Despesas" amount={expenses} scale={max} color={colors.expense} />
            </Panel>
            <Section><Label>Despesas por categoria</Label></Section>
            <Panel>
                {spending.length ? spending.map(([category, amount]) => (
                    <Bar key={category} label={category + ' · ' + Math.round(amount / expenses * 100) + '%'}
                        amount={amount} scale={expenses} color="#7843BF" />
                )) : <Hint>Sem despesas registradas neste mês.</Hint>}
            </Panel>
            <Section>
                <Pressable accessibilityRole="button" onPress={() => router.push('/transacoes')}>
                    <LinkText>Ver todas as transações →</LinkText>
                </Pressable>
            </Section>
        </ScrollView>
    );
}
