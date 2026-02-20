import React, { useState } from "react"
import api from "../api/axios"
import { useNavigate } from "react-router-dom"

function Header() {
  const [number, setNumber] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!number || !password) {
      setError("Telefon raqam va parol majburiy")
      return
    }

    setLoading(true)
    setError("")

    try {
      const res = await api.post("/auth/signin", {
        phone_number: number.startsWith("+") ? number : `+${number}`,
        password,
      })

      localStorage.setItem("token", res.data.token)
      navigate("/") // ✅ Home page
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message)
      } else {
        setError("Server bilan aloqa yo‘q ❌")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Telefon raqam"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />

        <input
          type="password"
          placeholder="Parol"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button disabled={loading}>
          {loading ? "Yuborilmoqda..." : "Jo'natish"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  )
}

export default Header