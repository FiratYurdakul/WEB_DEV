import TodoItem from './TodoItem.jsx'

function TodoList({ todos, onToggle, onEdit, onDelete }) {
  if (!todos.length) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/80 p-6 text-center">
        <p className="text-sm text-slate-500">
          Henüz bir göreviniz yok. Yukarıdan yeni görev ekleyin.
        </p>
      </div>
    )
  }

  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TodoList

