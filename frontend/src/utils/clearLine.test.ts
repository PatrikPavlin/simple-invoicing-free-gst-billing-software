import { describe, expect, it } from 'vitest';
import { createItem } from '../pages/invoices/types';
import { lineIsEmpty, lineRemoval } from './clearLine';

const empty = createItem(1);

describe('the trash button on an invoice line (#1934)', () => {
  it('clears the only line when there is something on it', () => {
    for (const line of [
      createItem(1, '7', '300'),
      { ...empty, productId: '7' },
      { ...empty, quantity: '2' },
      { ...empty, quantity: '' },
      { ...empty, unit_price: '0' },
      { ...empty, discount_value: '5' },
      { ...empty, description: 'Blue' },
      { ...empty, serials: ['A1'] },
    ]) {
      expect(lineIsEmpty(line)).toBe(false);
      expect(lineRemoval(line, 0, 1)).toEqual({ kind: 'clear', label: 'Clear line item 1', disabled: false });
    }
    expect(lineRemoval(empty, 0, 1, 'Not on the list').disabled).toBe(false);
  });

  it('has nothing to do on an only line that is empty', () => {
    expect(lineRemoval(empty, 0, 1)).toEqual({ kind: 'clear', label: 'Clear line item 1', disabled: true });
    expect(lineIsEmpty(empty)).toBe(true);
  });

  it('removes a line when there are two or more, empty or not', () => {
    expect(lineRemoval(empty, 0, 2)).toEqual({ kind: 'remove', label: 'Remove line item 1', disabled: false });
    expect(lineRemoval(createItem(2, '7', '300'), 1, 2)).toEqual({ kind: 'remove', label: 'Remove line item 2', disabled: false });
  });
});
