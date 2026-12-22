import { useState } from 'react';
import { FlatList, Modal, Pressable, View } from 'react-native';
import { useWallet } from '../../../hooks/useWallet';
import { PageTitle, EntryRow, EmptyEntries } from '../../../components/Wallet';
import { Label, Row, LinkText, colors } from '../../../components/Wallet/styles';
import { money, type Entry } from '../../../utils/finance';
import { Dialog, Overlay } from './styles';

export function Transaction() {
    const { entries, remove } = useWallet();
    const [selected, setSelected] = useState<Entry>();
    const [failed, setFailed] = useState(false);
    const [busy, setBusy] = useState(false);

    async function confirm() {
        if (!selected || busy) return;
        setBusy(true);
        try {
            await remove(selected.id);
            setSelected(undefined);
        } catch {
            setFailed(true);
        } finally {
            setBusy(false);
        }
    }

    return (
        <>
            <FlatList data={entries} keyExtractor={item => String(item.id)}
                contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 52, width: '100%', maxWidth: 600, alignSelf: 'center' }}
                ListHeaderComponent={<View style={{ marginVertical: 16 }}><PageTitle title="Minhas transações" /></View>}
                ListEmptyComponent={EmptyEntries}
                renderItem={({ item }) => <EntryRow entry={item} onRemove={() => { setFailed(false); setSelected(item); }} />} />
            <Modal visible={!!selected} transparent animationType="fade" onRequestClose={() => { if (!busy) setSelected(undefined); }}>
                <Overlay>
                    <Dialog>
                        <Label>Excluir lançamento?</Label>
                        {selected && <Label>{selected.description} · {money(selected.cents)}</Label>}
                        {failed && <Label>Não foi possível excluir. Tente novamente.</Label>}
                        <Row>
                            <Pressable accessibilityRole="button" hitSlop={10} disabled={busy} onPress={() => setSelected(undefined)}>
                                <LinkText>Cancelar</LinkText>
                            </Pressable>
                            <Pressable accessibilityRole="button" hitSlop={10} disabled={busy} onPress={confirm}>
                                <Label style={{ color: colors.expense }}>Excluir</Label>
                            </Pressable>
                        </Row>
                    </Dialog>
                </Overlay>
            </Modal>
        </>
    );
}
