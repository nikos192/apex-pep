"use client";

import styles from "./StoreShell.module.css";

interface QuantityPickerProps {
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  disabled?: boolean;
  max?: number;
  min?: number;
  label?: string;
}

export function QuantityPicker({ quantity, onQuantityChange, disabled = false, max = 10, min = 1, label = "Quantity" }: QuantityPickerProps) {
  return (
    <div className={styles.stepper}>
      <button type="button" disabled={disabled || quantity <= min} aria-label="Decrease quantity" onClick={() => onQuantityChange(quantity - 1)}>−</button>
      <input type="number" inputMode="numeric" name="quantity" aria-label={label} min={min} max={max} value={quantity} disabled={disabled}
        onChange={(event) => {
          const value = event.target.valueAsNumber;
          if (Number.isInteger(value) && value >= min && value <= max) onQuantityChange(value);
        }}
      />
      <button type="button" disabled={disabled || quantity >= max} aria-label="Increase quantity" onClick={() => onQuantityChange(quantity + 1)}>+</button>
    </div>
  );
}
