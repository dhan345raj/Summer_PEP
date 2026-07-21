import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="card">
      <h2>Counter</h2>
      <div className="counter-row">
        <button onClick={() => setCount(c => c - 1)}>−</button>
        <span>{count}</span>
        <button onClick={() => setCount(c => c + 1)}>+</button>
      </div>
    </div>
  )
}
