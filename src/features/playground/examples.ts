export const carouselDefaults = {
  autoplay: true,
  interval: 3000,
  infinite: true,
  showArrows: true,
  showDots: true,
};

export type CarouselSettings = typeof carouselDefaults;

type Example = {
  description: string;
  props: Record<string, boolean | number>;
  explanation: string;
};

export const examples: Record<string, Example> = {
  "image-carousel": {
    description: "Browse images with arrow keys, swipe gestures or autoplay.",
    props: carouselDefaults,
    explanation: "The selected index determines which image is visible. Arrows, dots and an autoplay timer can all change that index.",
  },
  timeline: {
    description: "Follow a sequence of events from an order to its delivery.",
    props: { showTime: true, showDescription: true },
    explanation: "The selected step is active. Earlier steps are completed and later steps show estimated times. Switching orientation rearranges the same ordered list.",
  },
  autocomplete: {
    description: "Find a matching suggestion as you type.",
    props: { minLength: 2, maxResults: 5 },
    explanation: "The first search waits 250 ms before fetching a city list. Later searches filter the cached list locally. Selecting a result fills the input.",
  },
  "data-table": {
    description: "Compare order totals and delivery statuses in a table.",
    props: { pageSize: 5, sortable: true },
    explanation: "Column definitions select the fields to display. Each order supplies the values for one row.",
  },
  "file-upload": {
    description: "Choose or drop files to validate size and count locally.",
    props: { multiple: false, maxFiles: 3 },
    explanation: "A file picker and a drop area can share one file selection. The demo checks each selection locally before adding it to the list.",
  },
  "multi-step-form": {
    description: "Break a longer form into smaller steps.",
    props: { showProgress: true, allowBack: true },
    explanation: "The current step selects the visible fields. A shared set of answers preserves earlier entries.",
  },
};
