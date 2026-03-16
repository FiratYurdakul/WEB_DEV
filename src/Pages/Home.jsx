import { useState } from 'react'
import TodoForm from '../Components/TodoForm.jsx'
import TodoList from '../Components/TodoList.jsx'

function HomePage() {
  const [todos, setTodos] = useState([])
  const [editingTodo, setEditingTodo] = useState(null)

  function handleCreate(todoData) {
    const newTodo = {
      id: crypto.randomUUID(),
      title: todoData.title,
      description: todoData.description,
      completed: false,
    }
    setTodos((prev) => [newTodo, ...prev])
    setEditingTodo(null)
  }

  function handleUpdate(updatedTodo) {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === updatedTodo.id ? updatedTodo : todo)),
    )
    setEditingTodo(null)
  }

  function handleToggle(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  function handleDelete(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
    if (editingTodo && editingTodo.id === id) {
      setEditingTodo(null)
    }
  }

  const isEditing = Boolean(editingTodo)

  return (
    <main className="min-h-screen bg-slate-100 py-10">
      <div className="mx-auto max-w-3xl px-4">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Görev Takip Uygulaması
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Eğitimdeki TODO App örneği temel alınarak hazırlanmış basit bir
            CRUD (Ekle / Listele / Güncelle / Sil) uygulaması.
          </p>
        </header>

        <section className="mb-6">
          <TodoForm
            initialTodo={editingTodo}
            onSave={isEditing ? handleUpdate : handleCreate}
            onCancel={() => setEditingTodo(null)}
          />
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-600">
              Görev Listesi
            </h2>
            <span className="text-xs text-slate-500">
              Toplam: {todos.length} • Tamamlanan:{' '}
              {todos.filter((t) => t.completed).length}
            </span>
          </div>
          <TodoList
            todos={todos}
            onToggle={handleToggle}
            onEdit={setEditingTodo}
            onDelete={handleDelete}
          />
        </section>
      </div>
    </main>
  )
}

export default HomePage

