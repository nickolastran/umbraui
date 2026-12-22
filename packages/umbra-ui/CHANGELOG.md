# umbra-ui

## 0.2.0

### Minor Changes

- 3c332e0: Three new components: `DateRangePicker` (two-month calendar with shortcuts, limits and full keyboard control, no date library), `OTPInput` (one real field drawn as boxes, with paste, autofill and checking, wrong and verified states) and `NotificationStack` (stacked notices you dismiss or swipe).
- bff9b97: Six more static components: `Combobox` (a searchable select), `NumberInput` (minus and plus buttons, clamped to `min` and `max`), `ToggleGroup` (single or multiple), `FileUpload` (drag and drop with type and size checks), `Stepper` (horizontal or vertical) and `EmptyState`.
- 9744142: Six new static components: `Accordion`, `Slider` (single value or range, wired to `FormField`), `Progress` (determinate or indeterminate), `Sheet` (a Dialog that slides in from any edge), `Breadcrumb` (with `asChild` for router links) and `Pagination` (controlled or uncontrolled; its page list is also exported as `pageRange`).
- bb5295c: `NumberTicker` counts with a 2s ease-out instead of a spring, so it no longer overshoots and bounces at the end. Whole-number counts stay whole between frames, the final width is reserved so layout does not shift as digits appear, and a new `duration` prop sets the length in seconds.
- 63c2ce9: State changes no longer snap. Dialog, Sheet, Popover, Tooltip, Select, Combobox and DropdownMenu animate out when they close. A loading `Button` swaps its label for a centred spinner instead of adding one beside it, so its width stays the same. Checkbox and Radio marks animate in and out.
- db9de27: Controls are larger on touch screens. Under `(pointer: coarse)`, `--umbra-size-sm/md/lg` grow from 28/32/40px to 36/44/48px, so buttons, inputs, tabs and menu items meet the 44px touch-target guideline. Avatars and circle skeletons keep their desktop sizes.

## 0.1.0

### Minor Changes

- 94300fb: Initial release: design tokens, ThemeProvider, static components (`umbra-ui`), animated components (`umbra-ui/motion`) and 3D components (`umbra-ui/3d`).
