function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  return (
    <li className="flex items-start justify-between gap-3 rounded-xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-200">
      <div className="flex flex-1 items-start gap-3">
        <button
          type="button"
          onClick={() => onToggle(todo.id)}
          className={`mt-1 h-5 w-5 rounded-full border-2 ${
            todo.completed
              ? 'border-emerald-500 bg-emerald-500'
              : 'border-slate-300 bg-white'
          }`}
          aria-label="Tamamlandı olarak işaretle"
        />
        <div>
          <h3
            className={`text-sm font-semibold ${
              todo.completed ? 'text-slate-400 line-through' : 'text-slate-800'
            }`}
          >
            {todo.title}
          </h3>
          {todo.description && (
            <p className="mt-1 text-xs text-slate-500">{todo.description}</p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onEdit(todo)}
          className="rounded-lg px-2 py-1 text-xs font-medium text-indigo-600 hover:bg-indigo-50"
        >
          Düzenle
        </button>
        <button
          type="button"
          onClick={() => onDelete(todo.id)}
          className="rounded-lg px-2 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50"
        >
          Sil
        </button>
      </div>
    </li>
  )
}

export default TodoItem

