import { useState } from 'react'

export default function App() {
  // 「状态」：React 里数据变了，界面会自动跟着变
  const [todos, setTodos] = useState([]) // 待办列表，每一项是 { id, text, done }
  const [text, setText] = useState('') // 输入框里的文字

  // 添加一条待办
  function addTodo() {
    const value = text.trim()
    if (!value) return // 空白就不加
    setTodos([...todos, { id: Date.now(), text: value, done: false }])
    setText('') // 清空输入框
  }

  // 勾选 / 取消勾选：切换「完成」状态
  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  // 删除一条
  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id))
  }

  // 还没完成的数量（不用单独存，直接算出来就行）
  const remaining = todos.filter((t) => !t.done).length

  return (
    <div className="page">
      <h1>待办清单</h1>

      <div className="input-row">
        <input
          className="new-input"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
          placeholder="写点什么要做的事…"
        />
        <button className="add-btn" onClick={addTodo}>
          添加
        </button>
      </div>

      <p className="count">
        {remaining === 0 ? '全部完成，好样的！' : `还剩 ${remaining} 件待办`}
      </p>

      <ul className="list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.done ? 'done' : ''}>
            <label className="item">
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
              />
              <span className="text">{todo.text}</span>
            </label>
            <button className="del" onClick={() => deleteTodo(todo.id)}>
              ×
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && <p className="empty">还没有任务，先加一条吧</p>}
    </div>
  )
}
