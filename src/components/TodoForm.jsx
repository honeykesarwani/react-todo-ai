import { useState } from 'react'

function TodoForm({ categories, onAdd }) {
  const [text, setText] = useState('')
  const [category, setCategory] = useState(categories[0])

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedText = text.trim()
    if (!trimmedText) return
    onAdd(trimmedText, category)
    setText('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        aria-label="Todo text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="What needs doing?"
      />
      <select aria-label="Todo category" value={category} onChange={(event) => setCategory(event.target.value)}>
        {categories.map((item) => <option key={item} value={item}>{item}</option>)}
      </select>
      <button type="submit">Add todo</button>
    </form>
  )
}

export default TodoForm