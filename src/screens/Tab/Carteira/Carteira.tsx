import { useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useWallet } from '../../../hooks/useWallet';
import { money, summarize } from '../../../utils/finance';
import { EmptyEntries, EntryRow } from '../../../components/Wallet';
import { Label, LinkText, Row, Section, Title, Badge, IconButton, Hint, colors } from '../../../components/Wallet/styles';
import { Card, Ring, CardText, Balance, Totals, Action } from './styles';

const actions = [
    { title: 'Receita', icon: 'arrow-down', href: '/lancamento?tipo=receita', color: colors.income, bg: '#E5F7F1' },
    { title: 'Despesa', icon: 'arrow-up', href: '/lancamento?tipo=despesa', color: colors.expense, bg: '#FFEEF0' },
    { title: 'Cartão', icon: 'card-outline', href: '/adicionar-cartao', color: '#5B259F', bg: '#F3EDFF' },
    { title: 'Relatório', icon: 'stats-chart', href: '/relatorio', color: '#4164B0', bg: '#EAF1FF' },
] as const;

export function Carteira() {
    const { entries } = useWallet();
    const [hidden, setHidden] = useState(false);
    const { balance, income, expenses } = useMemo(() => summarize(entries), [entries]);
    const amount = (value: number) => hidden ? '••••••' : money(value);

    return (
        <ScrollView contentContainerStyle={{ padding: 22, width: '100%', maxWidth: 600, alignSelf: 'center' }}>
            <Row>
                <View>
                    <Hint>WALLET</Hint>
                    <Title>Minha carteira</Title>
                </View>
                <IconButton accessibilityRole="button" accessibilityLabel="Notificações" onPress={() => router.navigate('/notificacao')}>
                    <Ionicons name="notifications-outline" color="#5B259F" size={22} />
                </IconButton>
            </Row>
            <Card>
                <Ring />
                <Row>
                    <CardText>Saldo atual</CardText>
                    <Pressable accessibilityRole="button" accessibilityLabel={hidden ? 'Mostrar saldo' : 'Ocultar saldo'}
                        hitSlop={12} onPress={() => setHidden(!hidden)}>
                        <Ionicons name={hidden ? 'eye-off-outline' : 'eye-outline'} color="white" size={23} />
                    </Pressable>
                </Row>
                <Balance numberOfLines={1} adjustsFontSizeToFit>{amount(balance)}</Balance>
                <Totals>
                    <View style={{ flex: 1 }}>
                        <CardText>↙ Receitas</CardText>
                        <CardText>{amount(income)}</CardText>
                    </View>
                    <View style={{ flex: 1 }}>
                        <CardText>↗ Despesas</CardText>
                        <CardText>{amount(expenses)}</CardText>
                    </View>
                </Totals>
            </Card>
            <Row>
                {actions.map(action => (
                    <Action key={action.title} accessibilityRole="button" onPress={() => router.push(action.href)}>
                        <Badge style={{ backgroundColor: action.bg }}>
                            <Ionicons name={action.icon} size={23} color={action.color} />
                        </Badge>
                        <Label style={{ fontSize: 12 }}>{action.title}</Label>
                    </Action>
                ))}
            </Row>
            <Section>
                <Label>Últimas transações</Label>
                <Pressable accessibilityRole="button" hitSlop={10} onPress={() => router.push('/transacoes')}>
                    <LinkText>Ver todas</LinkText>
                </Pressable>
            </Section>
            {entries.length ? entries.slice(0, 5).map(entry => <EntryRow key={entry.id} entry={entry} />) : <EmptyEntries />}
        </ScrollView>
    );
}
