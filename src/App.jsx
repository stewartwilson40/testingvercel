import { useState } from "react"
import reactLogo from "./assets/react.svg"
import viteLogo from "/vite.svg"
import "./App.css"
import { createClient } from "@supabase/supabase-js"

// Inisialisasi Supabase client
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)

function App() {
  const [count, setCount] = useState(0)
  const [todos, setTodos] = useState([])

  // Fungsi test query ke Supabase
  const testQuery = async () => {
    const { data, error } = await supabase.from("todos").select("*").limit(5)
    if (error) {
      alert("Error: " + error.message)
    } else {
      setTodos(data)
    }
  }

  // Fungsi panggil API Vercel (serverless function)
  const pingAPI = async () => {
    try {
      const res = await fetch("/api/hello")
      if (!res.ok) throw new Error("HTTP " + res.status)
      const json = await res.json()
      alert("API Response: " + JSON.stringify(json))
    } catch (err) {
      alert("Gagal ping API: " + err.message)
    }
  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React + Supabase</h1>
      <div className="card">
        <button onClick={() => setCount((c) => c + 1)}>
          count is {count}
        </button>
        <button onClick={testQuery}>Test Supabase</button>
        <button onClick={pingAPI}>Ping API</button>
        <pre>{JSON.stringify(todos, null, 2)}</pre>
      </div>
    </>
  )
}

export default App
