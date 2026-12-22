import Toggle from "./Toggle";
import type { CarouselSettings } from "./examples";

type Props = {
  settings: CarouselSettings;
  onChange: <K extends keyof CarouselSettings>(key: K, value: CarouselSettings[K]) => void;
  playing: boolean;
  atEnd: boolean;
  onTogglePlayback: () => void;
};

const row = "flex min-h-14 items-center justify-between gap-2 border-t border-line py-2 font-medium md:min-h-16";

function IntervalSelect({ value, disabled, onChange }: {
  value: number;
  disabled: boolean;
  onChange: (value: number) => void;
}) {
  return (
    <label className={row}>
      Interval
      <select value={value} disabled={disabled}
        onChange={event => onChange(Number(event.currentTarget.value))}
        className="min-h-10 cursor-pointer rounded-lg border border-line bg-surface px-3 text-control disabled:cursor-not-allowed disabled:text-muted">
        {[1, 2, 3, 5, 10].map(seconds => (
          <option key={seconds} value={seconds * 1000}>
            {seconds} {seconds === 1 ? "second" : "seconds"}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function CarouselControls({ settings, onChange, playing, atEnd, onTogglePlayback }: Props) {
  return (
    <>
      <div className="mb-6 border-b border-line">
        <Toggle label="Autoplay" checked={settings.autoplay}
          onChange={value => onChange("autoplay", value)} />
        <IntervalSelect value={settings.interval} disabled={!settings.autoplay}
          onChange={value => onChange("interval", value)} />
        <Toggle label="Infinite loop" checked={settings.infinite}
          onChange={value => onChange("infinite", value)} />
        <Toggle label="Show arrows" checked={settings.showArrows}
          onChange={value => onChange("showArrows", value)} />
        <Toggle label="Show dots" checked={settings.showDots}
          onChange={value => onChange("showDots", value)} />
      </div>
      <button type="button" disabled={!settings.autoplay} onClick={onTogglePlayback}
        className="mt-auto flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-line bg-subtle font-medium enabled:hover:bg-contact disabled:cursor-not-allowed disabled:text-muted">
        {settings.autoplay && <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>}
        {!settings.autoplay ? "Autoplay off" : playing ? "Pause autoplay" : atEnd ? "Replay" : "Resume autoplay"}
      </button>
    </>
  );
}
