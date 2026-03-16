export function createEmptyTodo() {
  return {
    id: crypto.randomUUID(),
    title: '',
    description: '',
    completed: false,
  }
}

