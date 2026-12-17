# Accessibility

`useVH` renders nothing of its own. It returns 1% of the window's inner height, and the app decides what to size with it. The pages are the app's, so the app's own accessibility target applies to them, such as WCAG 2.2 at level AA.

## What it supports

- **Zoom.** Zooming changes the window's inner height in CSS pixels, and fires a resize. The hook then returns the new value.

## Where it was checked

Its tests run in jsdom, which has no layout and no assistive technology. They check the value and its updates on a resize. Nobody has checked it in a browser while zooming.

## Known limitations

- **A height taken from the window doesn't follow the text size.** Text sized with the value doesn't grow with the browser's font size. A box sized to a share of the window can cut off text that grows inside it, or keep it from reflowing (WCAG 1.4.4 and 1.4.10). Size text in `rem`, and let a box that holds text grow with it.

## Reporting a barrier

If `useVH` keeps someone from using your app, open an [issue](https://github.com/dimazuien/react-viewport-height/issues). Say what the user tried, what happened, and which browser and assistive technology they used.
