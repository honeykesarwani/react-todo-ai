import { useEffect, useState } from 'react'
import CategoryFilter from './CategoryFilter'
import TodoForm from './TodoForm'
import TodoList from './TodoList'

const CATEGORIES = ['Work', 'Personal', 'Shopping']
const TODOS_STORAGE_KEY = 'react-todo-ai.todos'

function TodoApp() {
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem(TODOS_STORAGE_KEY)
      return savedTodos ? JSON.parse(savedTodos) : []
    } catch {
      return []
    }
  })
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  function addTodo(text, category) {
    setTodos((currentTodos) => [
      ...currentTodos,
      { id: Date.now(), text, category, completed: false },
    ])
  }

  function toggleTodo(id) {
    setTodos((currentTodos) => currentTodos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo,
    ))
  }

  function deleteTodo(id) {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id))
  }

  const visibleTodos = selectedCategory === 'All'
    ? todos
    : todos.filter((todo) => todo.category === selectedCategory)

  return (
    <main className="todo-app">
      <header className="todo-header">
        <h1>My todos</h1>
        <p>Keep the important things moving.</p>
      </header>
      <TodoForm categories={CATEGORIES} onAdd={addTodo} />
      <CategoryFilter
        categories={CATEGORIES}
        selectedCategory={selectedCategory}
        onSelect={setSelectedCategory}
      />
      <TodoList todos={visibleTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </main>
  )
}

export default TodoApp