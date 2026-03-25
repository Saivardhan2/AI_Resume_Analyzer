import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import api from "../services/api"

function SignupPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post("/auth/signup", { name, email, password })
      setMessage("Signup successful. Please login.")
      navigate("/login")
    } catch (error) {
      setMessage(error.response?.data?.message || "Signup failed.")
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4 rounded-xl bg-white p-6 shadow">
        <h1 className="text-2xl font-bold">Signup</h1>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
        <button className="w-full rounded-lg bg-indigo-600 px-3 py-2 font-medium text-white">Signup</button>
        <p className="text-sm text-slate-600">
          Already have account? <Link to="/login" className="text-indigo-600">Login</Link>
        </p>
        {message && <p className="text-sm text-rose-600">{message}</p>}
      </form>
    </main>
  )
}

export default SignupPage
