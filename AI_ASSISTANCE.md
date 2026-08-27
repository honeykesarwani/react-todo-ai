# How AI Assisted This Project

This Todo app was built using GitHub Copilot Chat (in VS Code) as a development assistant, following an iterative build-then-review process rather than accepting all output blindly.

## Where AI helped

- **Component scaffolding**: Copilot generated the full component structure (TodoApp, TodoForm, TodoList, TodoItem, CategoryFilter) from a single detailed prompt, correctly wiring state and props between them.
- **Styling**: Basic, clean CSS was generated without needing manual styling from scratch.
- **Self-correction**: While building, Copilot noticed it had exported an internal constant unnecessarily from TodoApp.jsx, removed the export on its own, and re-ran lint/build to confirm the app was clean before finishing — without being asked to.
- **Bug fixing**: When I reported two bugs, Copilot correctly diagnosed and fixed both without needing multiple rounds of clarification.

## Manual review and fixes I made

Testing the app manually (not just trusting it worked) surfaced two real issues AI missed on the first pass:

1. **No persistence**: Todos disappeared on page refresh since state only lived in React's `useState`, with no `localStorage` backing it. I caught this by manually refreshing the page after adding todos — something the initial prompt didn't explicitly ask for, so it's a reasonable gap, but one I had to catch through testing rather than reading the code.
2. **Keyboard accessibility gap**: Pressing Enter in the input field didn't submit the todo — the form wasn't using a proper `<form>` element with `onSubmit`, so only clicking the "Add" button worked. I found this by deliberately testing keyboard-only interaction, which is easy to overlook if you only test by clicking with a mouse.

Both issues were reported back to Copilot with specific, precise descriptions of the bug and the expected fix, rather than vague follow-ups — and both were verified by manually re-testing afterward rather than just accepting the fix summary.

## Reflection

AI was very effective at producing correct, working boilerplate and wiring quickly, and even caught one of its own small mistakes (the unnecessary export) unprompted. However, it didn't proactively test for real-world usage patterns like page refresh or keyboard-only navigation — those required me to actually use the app and think about edge cases, rather than just reading the generated code. This reinforced that AI-assisted development still requires the developer to genuinely test the output, not just trust that "it builds" means "it's correct."