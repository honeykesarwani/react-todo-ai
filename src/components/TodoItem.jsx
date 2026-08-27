function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li
      className={`todo-item${todo.completed ? ' completed' : ''}`}
      onClick={() => onToggle(todo.id)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') onToggle(todo.id)
      }}
      role="button"
      tabIndex="0"
    >
      <input className="todo-check" type="checkbox" checked={todo.completed} readOnly aria-label={`Mark ${todo.text} complete`} />
      <span className="todo-content">
        <span className="todo-text">{todo.text}</span>
        <span className="todo-category">{todo.category}</span>
      </span>
      <button
        className="delete-button"
        type="button"
        onClick={(event) => { event.stopPropagation(); onDelete(todo.id) }}
        aria-label={`Delete ${todo.text}`}
      >
        Delete
      </button>
    </li>
  )
}

export default TodoItem