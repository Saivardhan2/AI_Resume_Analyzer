import { Navigate, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import ResumeBuilderPage from './pages/ResumeBuilderPage'
import SignupPage from './pages/SignupPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/builder" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/builder" element={<ResumeBuilderPage />} />
    </Routes>
  )
}

export default App
