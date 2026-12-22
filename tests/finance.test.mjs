import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCents, summarize, parseDate, displayDate, today } from '../src/utils/finance.ts';

test('valores monetários em centavos', () => {
    assert.equal(parseCents('R$ 1.234,56'), 123456);
    assert.equal(parseCents('0,01'), 1);
    assert.equal(parseCents('34.5'), 3450);
    assert.equal(parseCents('1.000'), 100000);
    for (const input of ['', '0', '-1', '0,001', '1e3', '1,2,3', '1000000000']) {
        assert.equal(parseCents(input), null);
    }
});

test('datas locais e anos bissextos', () => {
    assert.equal(parseDate(displayDate(today())), today());
    assert.equal(parseDate('29/02/2024'), '2024-02-29');
    for (const input of ['29/02/2023', '31/04/2024', '01/01/9999', '12/12']) {
        assert.equal(parseDate(input), null);
    }
});

test('soma receitas e agrupa apenas as despesas, por ordem de valor', () => {
    assert.equal(summarize([]).balance, 0);
    const entries = [
        { category: 'Outros', cents: 100 },
        { category: 'Alimentação', cents: -75 },
        { category: 'Outros', cents: -20 },
        { category: 'Alimentação', cents: -15 },
    ];
    assert.deepEqual(summarize(entries), {
        income: 100, expenses: 110, balance: -10,
        spending: [['Alimentação', 90], ['Outros', 20]],
    });
});
