# Editorial Developer Portfolio & Resume Implementation Plan

We will implement this portfolio task-by-task, writing tests for all critical algorithms and visual components first, and validating each step in the browser and CLI before proceeding.

---

## Task 1: Scaffolding the React Vite Project [DONE]
*   [x] Scaffold the Vite React app in the current directory with `npx create-vite`.
*   [x] Configure Vitest and `jsdom` for browser testing.
*   [x] Verify with a sanity test that the runner works, then commit.

---

## Task 2: Fonts, Color Tokens, and Base CSS
*   [ ] Load fonts (`DM Serif Display`, `Inter`, `JetBrains Mono`) via `index.html`.
*   [ ] Establish CSS theme custom properties in `src/index.css`.
*   [ ] Build global layout grids, utility styles, and reset default browser padding.
*   [ ] Clean up default styles (remove unused assets, clean `src/main.jsx`).
*   [ ] Verify the styling imports, run `git diff`, and commit.

---

## Task 3: Animated Greeting Hero Component
*   [ ] Design the animated greeting component `src/components/GreetingHero.jsx`.
*   [ ] Implement a React-driven state machine cycling through greetings (*Hello*, *Salam*, *Bonjour*, *Konnichiwa*, *Ciao*, *Console.log("Hello")*) with a vertical slide/fade animation.
*   [ ] Add tactile, paper-style editorial CTA buttons.
*   [ ] Write unit tests verifying that the greeting text rotates and handles timers correctly.
*   [ ] Verify styling in the component, and commit.

---

## Task 4: Developer Manifesto & Bio Profile
*   [ ] Create `src/components/Manifesto.jsx`.
*   [ ] Implement a double-column layout describing Hamza's journey (16-year-old developer in Gujranwala, Pakistan, 9th standard) and interactive tags for hobbies (Chess, coding, Japanese, etc.).
*   [ ] Add smooth fade-in scrolling or hover interactions.
*   [ ] Write unit tests for rendering tags and bio text.
*   [ ] Commit the Manifesto component.

---

## Task 5: DSA Sandbox - Sorting Visualizer
*   [ ] Create `src/components/SortingVisualizer.jsx`.
*   [ ] Implement Bubble Sort, Merge Sort, and Quick Sort generators that yield the state of the array at each step (comparisons, swaps, sorted indices).
*   [ ] Design controls: Play, Pause, Step Forward, Speed Slider, and Reset.
*   [ ] Display clean, horizontal bar charts with highlight colors for active index comparison.
*   [ ] Write unit tests verifying that the sorting generators correctly trace array mutations and highlight indices.
*   [ ] Commit the Sorting Visualizer.

---

## Task 6: DSA Sandbox - Minimax Chess AI Sandbox
*   [ ] Create `src/components/ChessSandbox.jsx`.
*   [ ] Implement a lightweight chess board interface.
*   [ ] Code a Minimax search engine in JS with Alpha-Beta pruning to calculate AI moves.
*   [ ] Build a live Diagnostics Panel: display depth search, total nodes evaluated, execution time, and pruning cuts.
*   [ ] Write unit tests for the Minimax decision maker to guarantee it makes valid, logical moves and counts nodes correctly.
*   [ ] Commit the Chess AI Sandbox.

---

## Task 7: Projects, Chronology, and DSASandbox Integration
*   [ ] Create `src/components/Projects.jsx` and `src/components/Chronology.jsx`.
*   [ ] Design an editorial timeline showing experience/projects using CSS grid and clean 1px rules.
*   [ ] Combine Sorting and Chess into a single tabbed sandbox wrapper `src/components/DsaSandbox.jsx`.
*   [ ] Commit these components.

---

## Task 8: App Integration, Theme Toggling, & Verification
*   [ ] Integrate all sections into `src/App.jsx`.
*   [ ] Add a global navigation header with a Light/Dark mode switcher.
*   [ ] Write integration tests for the tab switching and theme toggling.
*   [ ] Perform a final audit, build the application for verification, and complete the branch.