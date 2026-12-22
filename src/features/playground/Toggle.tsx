const row = "flex min-h-14 items-center justify-between gap-2 border-t border-line py-2 font-medium md:min-h-16";

type ToggleProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export default function Toggle({ label, checked, onChange }: ToggleProps) {
  return (
    <label className={`${row} cursor-pointer`}>
      {label}
      <input type="checkbox" role="switch" checked={checked}
        onChange={event => onChange(event.currentTarget.checked)}
        className="h-7 w-12 shrink-0 cursor-pointer appearance-none rounded-full bg-muted p-1 checked:bg-accent before:block before:size-5 before:rounded-full before:bg-canvas checked:before:translate-x-5 forced-colors:appearance-auto" />
    </label>
  );
}
