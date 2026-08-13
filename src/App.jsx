import { useState, useCallback, memo } from 'react'

// 空列表提到外面：只创建一次。
// 否则每次渲染都会新建一个空数组，又被 React 丢弃，白费力气。
const EMPTY_TODOS = []

// 单条待办，抽成独立组件并用 memo 包裹。
// 好处：勾选 / 删除某一条时，只有这一条重画，其它条目都不动。
const TodoItem = memo(function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.done ? 'done' : ''}>
      <label className="item">
        <input
          type="checkbox"
          className="check"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />
        <span className="text">{todo.text}</span>
      </label>
      <button className="del" onClick={() => onDelete(todo.id)} aria-label="删除">
        ×
      </button>
    </li>
  )
})

export default function App() {
  const [todos, setTodos] = useState(EMPTY_TODOS) // 待办列表
  const [text, setText] = useState('') // 输入框文字

  // 添加一条待办：要读输入框 text，保持普通函数即可
  function addTodo() {
    const value = text.trim()
    if (!value) return // 空白就不加
    setTodos((prev) => [...prev, { id: Date.now(), text: value, done: false }])
    setText('') // 清空输入框
  }

  // 切换完成状态：用「函数式更新」，prev 永远是最新列表，
  // 回调不依赖外部变量，引用能保持稳定（这样才能让上面的 memo 生效）
  const toggleTodo = useCallback((id) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }, [])

  // 删除一条：同样是函数式更新
  const deleteTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }, [])

  // 派生值：渲染时直接算，不用单独存一份状态
  const total = todos.length
  const remaining = todos.filter((t) => !t.done).length
  const completed = total - remaining
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <div className="page">
      <div className="receipt">
        <header className="head">
          <h1>待办清单</h1>
        </header>

        {/* 进度线：实线=已完成，虚线=未完成 */}
        <div
          className="meter"
          role="progressbar"
          aria-label="完成进度"
          aria-valuemin="0"
          aria-valuemax={total || 1}
          aria-valuenow={completed}
        >
          <span className="meter-fill" style={{ transform: `scaleX(${percent / 100})` }} />
        </div>

        {total > 0 && (
          <p className="count">
            {remaining === 0 ? (
              <span className="count-done">全部完成，好样的！</span>
            ) : (
              <>
                <span className="count-num">{remaining}</span>
                <span className="count-label">件未完成</span>
              </>
            )}
          </p>
        )}

        <div className="input-row">
          <input
            className="new-input"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTodo()}
            placeholder="写点什么要做的事…"
            aria-label="新待办"
            name="todo"
            autoComplete="off"
          />
          <button className="add-btn" onClick={addTodo}>
            添加
          </button>
        </div>

        {total > 0 ? (
          <ul className="list">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))}
          </ul>
        ) : (
          <p className="empty">还没有任务，先加一条吧</p>
        )}

        {total > 0 && (
          <footer className="foot">
            <span>完成 {completed}</span>
            <span>共 {total}</span>
          </footer>
        )}
      </div>
    </div>
  )
}
