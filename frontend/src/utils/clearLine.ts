type ClearableLine = {
  id: number;
  productId: string;
  quantity: string;
  unit_price: string;
  description: string;
  discount_value: string;
  serials: string[];
};

/** A line that looks like a new one: nothing picked or typed, and Qty still 1. `typedName` is the text in its item box. */
export function lineIsEmpty(line: ClearableLine, typedName = ''): boolean {
  return !line.productId
    && typedName === ''
    && line.quantity === '1'
    && line.unit_price === ''
    && line.description === ''
    && line.discount_value === ''
    && line.serials.length === 0;
}

export type LineRemoval = {
  /** `clear` on a bill's only line (#1934), which can be emptied but not removed. */
  kind: 'remove' | 'clear';
  /** The button's `aria-label` and `title`. */
  label: string;
  /** The only line is already empty, so there is nothing to clear. */
  disabled: boolean;
};

/** What the trash button on a line does. */
export function lineRemoval(line: ClearableLine, index: number, lineCount: number, typedName = ''): LineRemoval {
  return lineCount > 1
    ? { kind: 'remove', label: `Remove line item ${index + 1}`, disabled: false }
    : { kind: 'clear', label: `Clear line item ${index + 1}`, disabled: lineIsEmpty(line, typedName) };
}
