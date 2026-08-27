# Prompts Used

This file documents the key prompts used while building this app with GitHub Copilot Chat.

## Prompt 1: Initial build

I'm building a Todo app in React (Vite scaffold already set up). I need:

1. Todos have: id, text, category (Work/Personal/Shopping), completed (boolean)
2. Users can add a new todo by typing text and selecting a category
3. Users can mark a todo as complete/incomplete by clicking it
4. Users can delete a todo
5. Users can filter todos by category (including an "All" option)
6. Use React useState for state management, functional components only
7. Keep styling simple but clean - use plain CSS

Please create the components in src/components/ (e.g. TodoApp.jsx, TodoForm.jsx, TodoList.jsx, TodoItem.jsx, CategoryFilter.jsx) and wire them into App.jsx.

**Result:** Copilot scaffolded all 5 components, wired them into App.jsx, and even caught and removed an unnecessary export of an internal constant on its own before finishing. It ran `npm run lint` and `npm run build` to self-verify before declaring the task done.

## Prompt 2: Bug fixes after manual testing

I tested the app and found two issues:

1. Todos disappear when I refresh the page - there's no persistence. Please add localStorage so todos are saved and restored on page load.

2. I can't add a todo using only the keyboard - pressing Enter in the text input doesn't submit the form. Please fix this so Enter key submits the todo (make sure the form uses a proper <form> element with onSubmit, and the button has type="submit").

Please make both fixes and explain what you changed.

**Result:** Copilot added localStorage read/write logic and fixed the form to use a proper `<form onSubmit={...}>` structure so Enter key submission works. Both fixes were tested manually and confirmed working.
