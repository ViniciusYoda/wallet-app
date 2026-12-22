export type Entry = {
    id: number;
    description: string;
    category: string;
    date: string;
    cents: number; // Despesas são negativas.
};

export const categories = {
    receita: ['Salário', 'Freelance', 'Investimentos', 'Outros'],
    despesa: ['Alimentação', 'Moradia', 'Transporte', 'Saúde', 'Lazer', 'Compras', 'Outros'],
};

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const money = (cents: number) => currency.format(cents / 100);

export function parseCents(text: string) {
    const raw = text.trim().replace(/^R\$\s*/, '');
    if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(raw) && !/^\d+\.\d{1,2}$/.test(raw)) return null;
    const normalized = /^\d+\.\d{1,2}$/.test(raw) ? raw : raw.replace(/\./g, '').replace(',', '.');
    const [whole, fraction = ''] = normalized.split('.');
    const cents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
    return cents > 0 && cents <= 99999999999 ? cents : null;
}

export function today() {
    const now = new Date();
    return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
}

export const displayDate = (iso: string) => iso.split('-').reverse().join('/');

export function parseDate(text: string) {
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(text)) return null;
    const iso = text.split('/').reverse().join('-');
    const date = new Date(iso + 'T00:00:00Z');
    if (isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== iso || iso > today()) return null;
    return iso;
}

export function summarize(entries: Entry[]) {
    let income = 0, expenses = 0;
    const spending = new Map<string, number>();
    for (const { cents, category } of entries) {
        if (cents > 0) income += cents;
        else {
            expenses -= cents;
            spending.set(category, (spending.get(category) ?? 0) - cents);
        }
    }
    return { income, expenses, balance: income - expenses, spending: [...spending].sort((a, b) => b[1] - a[1]) };
}
