import { useRef, useState } from 'react';
import { ScrollView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ButtonPersonalizado } from '../../../components/ButtonPersonalizado';
import { PageTitle } from '../../../components/Wallet';
import { Label, Row, Hint, colors } from '../../../components/Wallet/styles';
import { useWallet } from '../../../hooks/useWallet';
import { categories, parseDate, parseCents, displayDate, today } from '../../../utils/finance';
import { Field, Choice, Options } from './styles';

export function Lancamento() {
    const { tipo } = useLocalSearchParams<{ tipo?: string }>();
    const { add } = useWallet();
    const [kind, setKind] = useState<keyof typeof categories>(tipo === 'receita' ? 'receita' : 'despesa');
    const [category, setCategory] = useState(categories[kind][0]);
    const [description, setDescription] = useState('');
    const [value, setValue] = useState('');
    const [date, setDate] = useState(displayDate(today()));
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);
    const busy = useRef(false);

    async function save() {
        if (busy.current) return;
        const cents = parseCents(value);
        const iso = parseDate(date);
        if (!cents) return setError('Informe um valor entre R$ 0,01 e R$ 999.999.999,99.');
        if (!description.trim()) return setError('Informe uma descrição.');
        if (!iso) return setError('Use uma data válida até hoje no formato DD/MM/AAAA.');
        busy.current = true;
        setSaving(true);
        try {
            await add({ cents: kind === 'receita' ? cents : -cents, description: description.trim(), category, date: iso });
        } catch {
            setError('Não foi possível salvar. Tente novamente.');
            busy.current = false;
            setSaving(false);
            return;
        }
        if (router.canGoBack()) router.back();
        else router.replace('/');
    }

    return (
        <ScrollView automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ width: '100%', maxWidth: 540, alignSelf: 'center', padding: 22, gap: 13, paddingBottom: 52 }}>
            <PageTitle title="Novo lançamento" />
            <Row>
                {(['receita', 'despesa'] as const).map(option => (
                    <Choice key={option} $active={kind === option} style={{ flex: 1 }}
                        accessibilityRole="button" accessibilityState={{ selected: kind === option }}
                        onPress={() => {
                            if (kind !== option) {
                                setKind(option);
                                setCategory(categories[option][0]);
                            }
                        }}>
                        <Label style={{ color: kind === option ? 'white' : '#5B259F' }}>
                            {option === 'receita' ? 'Receita' : 'Despesa'}
                        </Label>
                    </Choice>
                ))}
            </Row>
            <Label>Valor (R$)</Label>
            <Field accessibilityLabel="Valor" keyboardType="decimal-pad" value={value} placeholder="0,00"
                onChangeText={setValue} maxLength={18} style={{ fontSize: 24 }} />
            <Label>Descrição</Label>
            <Field accessibilityLabel="Descrição" value={description} maxLength={80} onChangeText={setDescription}
                placeholder={kind === 'receita' ? 'Ex. Salário' : 'Ex. Supermercado'} />
            <Label>Categoria</Label>
            <Options>
                {categories[kind].map(item => (
                    <Choice key={item} accessibilityRole="button" accessibilityState={{ selected: item === category }}
                        $active={item === category} onPress={() => setCategory(item)}>
                        <Label style={{ color: category === item ? 'white' : '#5B259F', fontSize: 13 }}>{item}</Label>
                    </Choice>
                ))}
            </Options>
            <Label>Data</Label>
            <Field accessibilityLabel="Data" value={date} placeholder="DD/MM/AAAA" keyboardType="number-pad" maxLength={10}
                onChangeText={text => setDate(text.replace(/\D/g, '').slice(0, 8).replace(/^(\d{2})(\d)/, '$1/$2').replace(/^(\d{2}\/\d{2})(\d)/, '$1/$2'))} />
            {!!error && <Label accessibilityRole="alert" style={{ color: colors.expense }}>{error}</Label>}
            <ButtonPersonalizado accessibilityRole="button" title="Salvar lançamento" onPress={save}
                isLoading={saving} style={{ backgroundColor: '#5B259F', marginTop: 4, borderRadius: 16 }} />
            <Hint>Os dados ficam salvos apenas neste dispositivo.</Hint>
        </ScrollView>
    );
}
