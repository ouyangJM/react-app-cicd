import { useEffect, useState } from 'react'

function App() {
  const [res, setRes] = useState("")

  useEffect(() => {
    // 开发环境本地后端地址；部署后会自动走 /api
    fetch("/api/hello")
      .then(r => r.json())
      .then(data => {
        setRes(data.msg)
      })
  }, [])

  return (
    <div style={{ padding: "30px" }}>
      <h1>React + FastAPI Demo</h1>
      <p>后端返回：{res}</p>
      <p>修改测试</p>
      <p>修改测试2</p>
      <p>修改测试3</p>
    </div>
  )
}

export default App