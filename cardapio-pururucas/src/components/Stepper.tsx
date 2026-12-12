import { MinusIcon, PlusIcon } from './Icons';

interface StepperProps {
  value: number;
  label: string;
  onIncrement: () => void;
  onDecrement: () => void;
  small?: boolean;
}

export function Stepper({ value, label, onIncrement, onDecrement, small }: StepperProps) {
  return (
    <div className={`stepper${small ? ' stepper--small' : ''}`} role="group" aria-label={label}>
      <button
        type="button"
        onClick={onDecrement}
        aria-label={`Diminuir quantidade de ${label}`}
        disabled={value <= 1}
      >
        <MinusIcon size={small ? 14 : 16} />
      </button>
      <span aria-live="polite" aria-atomic="true">
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        aria-label={`Aumentar quantidade de ${label}`}
        disabled={value >= 99}
      >
        <PlusIcon size={small ? 14 : 16} />
      </button>
    </div>
  );
}
