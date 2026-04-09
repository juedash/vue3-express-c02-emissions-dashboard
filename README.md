# Frontend Exercise

## Context

Imagine you're working on a product that visualises sustainability and emission data for corporate clients in a clear and accessible way.

An internal backend team provides a REST API. Your task is to build a small analytics interface that makes key CO₂ metrics understandable and usable.

## Setup

```bash
pnpm install
pnpm dev
```

- Frontend: `http://localhost:5173`
- Mock API: `http://localhost:3001`

### Scripts

```bash
pnpm dev          # starts frontend + mock api in parallel
pnpm dev:frontend
pnpm dev:api
pnpm typecheck
pnpm lint
pnpm test
```

### Repo Structure

```text
apps/
  frontend/       # Vue 3 + TypeScript + Tailwind CSS + Vite
  mock-api/       # Express mock server with static CO₂ data
```

## Task

Build a small dashboard based on the provided mock API.

### Minimum Scope

- Fetch data from the REST API
- Visualise the data in a meaningful, understandable UI
- Show at least:
  - An overall summary
  - A trend over time
  - A breakdown by scope or category
- Use TypeScript cleanly
- Separate API DTOs from frontend domain models
- Use mappers or transformation logic between API and UI
- Handle loading, error, and empty states

### What We Care About

We are **not** looking for maximum feature coverage.

What we're really interested in:

- How do you prioritise?
- How do you deal with incomplete requirements?
- How pragmatic is your solution?
- How clear and maintainable is your code?
- How well do you prepare data for end users?
- How good is your UX/UI sense?
- How do you use AI thoughtfully, rather than letting it drive?

## Constraints

- Time budget: approx. 2 to 3 hours
- You may use AI tools
- Please briefly document:
  - what you deliberately implemented
  - what you left out
  - where you made trade-offs
  - which AI tools you used, how, and for what purpose

## Expected Deliverable

- A working solution in this repository
- Add a section below with:
  - Architectural decisions
  - Open points
  - AI usage / tools / skills / prompts / approach

## Bonus

Optional, if it makes sense within your time budget:

- Filters or simple interactions
- Drilldown or detail views
- Small accessibility improvements
- Meaningful tests
- Visual polish

## Important Note

Please do **not** try to implement everything. We'd rather see a clear, well-reasoned 80/20 approach than a half-finished full build.

---

## Your Notes
## Architectural Decisions

The project is structured to keep the dashboard modular and easy to maintain.

The main page lives inside the `views` folder, which represents the pages of the application.  
Each section of the dashboard is implemented as its own component inside `components`.

Since all dashboard sections share the same layout and handling for loading, error, and empty states, a reusable `DashboardSection` component is used.  
This component acts as a wrapper and receives the section content through a slot. This keeps the styling and state handling consistent across all sections and avoids duplicating logic.

Data fetching is handled inside a composable (`useDashboard`). Each API endpoint is requested separately so that one failing request does not block the rest of the dashboard.

TypeScript types are defined for the API responses to keep the data structures explicit and easier to work with.

---

## What I Deliberately Implemented

- Modular dashboard structure where each section is its own component
- A reusable `DashboardSection` wrapper for consistent layout
- Typed API responses using TypeScript
- A composable for managing API requests and loading states
- A reusable circular percentage component for the data quality score
- A reusable chart component for the trend visualization using Chart.js
- A simple unit test using Vitest to demonstrate the testing setup

---

## What I Left Out

Some aspects were intentionally kept minimal in order to keep the challenge focused:

- Full test coverage
- Advanced state management
- Global design system or theme setup
- Complex error handling strategies

In a larger production project these areas would normally be expanded.

---

## Trade-offs

Some trade-offs were made to keep the implementation simple and focused on the core functionality.

For example, the dashboard fetches each section independently instead of introducing a more complex global data layer. This keeps the logic straightforward while still allowing the sections to load in parallel.

The styling focuses on clarity and consistency rather than building a full design system.

---

## AI Usage

AI tools were used mainly to speed up small implementation tasks and generate initial component structures.

### Tools Used
- Autocomplete
- Codex

### How AI Was Used

AI was used to help generate starting points for a few UI components and to assist with repetitive tasks such as:

- generating a circular percentage visualization component
- generating a reusable chart component using Chart.js
- exploring layout options for displaying emissions by category

The generated code was reviewed and adjusted to fit the structure of the project.

### Prompts Used

**Data Quality Score Component**

Create a Vue 3 component using tailwind and typescript that shows a percentage value inside a circle. The circle should visually represent the percentage, where that portion of the circle is filled with the main color and the rest uses a secondary color. The percentage value should be displayed in the center of the circle. The component should be reusable and accept the percentage as a prop.

**Trend Chart Component**

Create a Vue 3 component using tailwind and typescript that uses chartjs to display monthly data in a line chart. The component should be reusable, accept the chart data as props, and have a clean, modern design.

**Emissions by Category**

Create Vue 3 component that uses tailwind and typescript to show a list of values that are organised by category. Give me some visual options as well.