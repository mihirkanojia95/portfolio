import type { ComponentProps } from "react";
import type ImageCarousel from "@/components/shared/ImageCarousel";
import PropsTable, { type PropRow } from "@/components/shared/PropsTable";

type Props = ComponentProps<typeof ImageCarousel>;

// Require an entry for every public prop, including optional ones.
const props = {
  images: {
    type: "readonly Slide[]",
    description: "Supply one source and one alt description per slide. An empty list displays “No images available.”",
  },
  label: {
    type: "string",
    defaultValue: '"Image gallery"',
    description: "Names the carousel for screen readers. Give each gallery on a page a distinct name.",
  },
  autoplay: {
    type: "boolean",
    defaultValue: "false",
    description: "Enables timed playback and the Play/Pause control when there are at least two images.",
  },
  interval: {
    type: "number",
    defaultValue: "3000",
    description: "Delay between automatic advances in milliseconds. Use a positive, finite number.",
  },
  infinite: {
    type: "boolean",
    defaultValue: "true",
    description: "Wraps between the first and last images. Set to false to stop at either end.",
  },
  showArrows: {
    type: "boolean",
    defaultValue: "true",
    description: "Shows Previous and Next buttons. Keyboard and swipe navigation still work when hidden.",
  },
  showDots: {
    type: "boolean",
    defaultValue: "true",
    description: "Shows a button for each slide and highlights the current position.",
  },
} satisfies Record<keyof Props, Omit<PropRow, "name">>;

const rows = Object.entries(props).map(([name, details]) => ({ name, ...details }));

export function CarouselPropsDocumentation() {
  return (
    <div className="space-y-4">
      <p>Only <code>images</code> is required. The table shows the component defaults.
        This playground starts with autoplay enabled and uses the label “Mountain landscapes”.</p>
      <PropsTable caption="ImageCarousel props" rows={rows} />
      <p className="text-control">Each <code>Slide</code> contains a <code>src</code> accepted by Next.js Image
        and an <code>alt</code> string describing the photograph.</p>
      <pre className="overflow-x-auto rounded-lg bg-subtle p-4 text-accent"><code>{`<ImageCarousel
  images={images}
  label="Hotel rooms"
  infinite={false}
/>`}</code></pre>
    </div>
  );
}

const steps = [
  {
    title: "Select a slide",
    text: "React stores the current position as a zero-based index. Selecting the third dot sets the index to 2. The photo, highlighted dot and 3 / 5 counter all read that same position.",
  },
  {
    title: "Move past the last slide",
    text: "With five images, Next on the last slide calculates (4 + 1) % 5 = 0. Previous on the first calculates (0 − 1 + 5) % 5 = 4. Turn off Infinite loop to disable the arrow at each boundary.",
  },
  {
    title: "Run one timer",
    text: "Autoplay uses a browser interval. Each tick reads the latest index through a functional state update. When the delay changes, React clears the old timer before starting another. Leaving the playground clears it too.",
  },
  {
    title: "Pause and resume",
    text: "Moving the mouse over the image pauses the timer temporarily. Focusing the carousel itself or choosing a slide pauses playback until you press Play. Hidden tabs skip advances. With reduced motion enabled, playback starts paused.",
  },
];

const shortcuts = [
  ["← / →", "Previous or next image"],
  ["Home / End", "First or last image"],
  ["Enter / Space", "Activate a focused button"],
];

export function CarouselExplanation() {
  return (
    <div className="space-y-6">
      <ol className="grid gap-5 md:grid-cols-2 md:gap-x-8">
        {steps.map(({ title, text }, i) => (
          <li key={title} className="flex items-start gap-3">
            <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-contact text-caption font-semibold text-accent">{i + 1}</span>
            <div>
              <h3 className="font-semibold text-ink">{title}</h3>
              <p className="mt-1 text-control leading-relaxed">{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="border-t border-line pt-5">
        <h3 className="font-semibold text-ink">Keyboard and touch</h3>
        <p className="mt-1 text-control">Press Tab to focus the preview. On a touchscreen, swipe left to advance or right to go back.</p>
        <dl className="mt-3 space-y-2">
          {shortcuts.map(([keys, action]) => (
            <div key={keys} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-control">
              <dt className="min-w-32"><kbd className="rounded border border-line bg-subtle px-2 py-0.5 text-caption text-ink">{keys}</kbd></dt>
              <dd>{action}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="rounded-lg bg-contact p-4 text-control text-accent">
        <strong>Try it yourself.</strong> Turn off Infinite loop, focus the preview and press End.
        Next is disabled. Turn looping back on and click Next to return to the first image.
      </p>
    </div>
  );
}
