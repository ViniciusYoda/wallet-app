import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';
import { ActivityIndicator, Button, Text, View } from 'react-native';
import { deleteEntry, insertEntry, loadEntries } from '../services/wallet';
import type { Entry } from '../utils/finance';

type Wallet = {
    entries: Entry[];
    add: (entry: Omit<Entry, 'id'>) => Promise<void>;
    remove: (id: number) => Promise<void>;
};

const Context = createContext<Wallet | null>(null);

export function WalletProvider({ children }: PropsWithChildren) {
    const [entries, setEntries] = useState<Entry[]>();
    const [failed, setFailed] = useState(false);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let active = true;
        loadEntries().then(rows => {
            if (active) setEntries(rows);
        }).catch(error => {
            console.error(error);
            if (active) setFailed(true);
        });
        return () => { active = false; };
    }, [attempt]);

    async function add(input: Omit<Entry, 'id'>) {
        const saved = await insertEntry(input);
        setEntries(previous => [saved, ...(previous ?? [])].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id));
    }

    async function remove(id: number) {
        await deleteEntry(id);
        setEntries(previous => previous?.filter(row => row.id !== id));
    }

    if (failed) return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 }}>
            <Text>Não foi possível abrir a carteira local.</Text>
            <Button title="Tentar novamente" onPress={() => { setFailed(false); setAttempt(n => n + 1); }} />
        </View>
    );
    if (!entries) return <ActivityIndicator style={{ flex: 1 }} />;
    return <Context.Provider value={{ entries, add, remove }}>{children}</Context.Provider>;
}

export function useWallet() {
    const wallet = useContext(Context);
    if (!wallet) throw new Error('WalletProvider ausente');
    return wallet;
}
