type ChoiceGroupProps<Value extends string> = {
  legend: string;
  name: string;
  options: readonly { value: Value; label: string }[];
  value: Value;
  onChange: (value: Value) => void;
};

/** A row of buttons where exactly one is chosen. Radio inputs underneath. */
export function ChoiceGroup<Value extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: ChoiceGroupProps<Value>) {
  return (
    <fieldset>
      <legend className="font-semibold">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className="focus-ring flex min-h-11 cursor-pointer items-center rounded-full border border-outline px-4 font-medium transition-colors duration-fast has-[:checked]:bg-content has-[:checked]:text-canvas"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
