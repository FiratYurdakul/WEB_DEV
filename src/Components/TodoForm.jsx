import { useState } from 'react'

function TodoForm({ initialTodo, onSave, onCancel }) {
  const [title, setTitle] = useState(initialTodo?.title ?? '')
  const [description, setDescription] = useState(
    initialTodo?.description ?? '',
  )

  function handleSubmit(event) {
    event.preventDefault()
    if (!title.trim()) return

    onSave({
      ...initialTodo,
      title: title.trim(),
      description: description.trim(),
    })
    setTitle('')
    setDescription('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 rounded-xl bg-white/80 p-4 shadow-sm ring-1 ring-slate-200 backdrop-blur-sm"
    >
      <h2 className="mb-3 text-lg font-semibold text-slate-800">
        {initialTodo ? 'Görevi Güncelle' : 'Yeni Görev Ekle'}
      </h2>
      <div className="mb-3">
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Başlık
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Örn: Alışveriş yap"
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        />
      </div>
      <div className="mb-4">
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Açıklama (opsiyonel)
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Detay ekleyebilirsiniz..."
          rows={3}
          className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        />
      </div>
      <div className="flex items-center justify-end gap-2">
        {initialTodo && (
          <button
            type="button"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
            onClick={onCancel}
          >
            İptal
          </button>
        )}
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
        >
          {initialTodo ? 'Kaydet' : 'Ekle'}
        </button>
      </div>
    </form>
  )
}

export default TodoForm

