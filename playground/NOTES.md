# NOTES

## Modal

My implementation:
- Focus trapping
- Escape key closes the dialog
- Focus returns to the trigger
- Correct ARIA roles

What shadcn does better:
- Uses React Portal to render outside the DOM tree.
- More robust focus trapping using Radix UI.
- Better handling of nested dialogs.
- Better accessibility defaults.

## Tabs

My implementation:
- Arrow key navigation
- Home and End support
- ARIA roles

What shadcn does better:
- Uses a roving tabindex implementation.
- More flexible component composition.
- Better state management.

## Disclosure

My implementation:
- Toggle with Enter and Space.
- Uses aria-expanded and aria-controls.

What I learned:
- Building these components manually helped me understand keyboard navigation, focus management, and the WAI-ARIA Authoring Practices.