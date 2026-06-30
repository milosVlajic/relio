# Relio Frontend Assignment

A small frontend assignment built with React and TypeScript.

The task is to create a widget that allows the user to select up to three elements from a large list.

## Tech stack

- React
- TypeScript
- Vite
- MUI
- Emotion styled components

## Features

- Display currently selected items
- Select up to 3 elements from a list
- Open selection panel with "Change my choice"
- Save or cancel temporary selection changes
- Remove selected items using chip delete action
- Search elements by substring
- Filter elements by number:
  - No filter
  - Greater than 100
  - Greater than 2500
  - Greater than 10000
- Search and filter work together
- Disable unchecked items when 3 elements are already selected
- Fixed-height scrollable list
- Virtualized list rendering for better performance with 15,000 elements
- Empty state when no elements match the search/filter

## Getting started

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

The app will be available at the local URL printed in the terminal, usually:

http://localhost:5173/

## Build

Create production build:

```bash
npm run build
```

## Implementation notes

The widget uses local React state because the state is isolated to this component and does not require a global state management solution.

The selection state is split into two parts:

- `savedSelectedIds` — confirmed selected items displayed on the main page
- `draftSelectedIds` — temporary selected items while the selection panel is open

This makes the Save/Cancel behavior straightforward:

- **Save** copies draft selection into saved selection
- **Cancel** closes the panel without changing the saved selection

The list contains 15,000 generated elements. To avoid rendering thousands of MUI checkbox rows at once, the list is manually virtualized and only visible rows are rendered.
