import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'

function Nav() {
  const link = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'
    }`
  return (
    <nav className="flex gap-2 p-4 border-b border-gray-200 bg-white sticky top-0 z-10">
      <span className="font-bold text-indigo-600 mr-4 self-center">LangApp</span>
      <NavLink to="/" className={link} end>Words</NavLink>
      <NavLink to="/notes" className={link}>Notes</NavLink>
    </nav>
  )
}

function Placeholder({ title }) {
  return (
    <div className="flex items-center justify-center h-64 text-gray-400">
      <p>{title} — coming in Phase 3</p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Nav />
        <main className="max-w-3xl mx-auto p-4">
          <Routes>
            <Route path="/" element={<Placeholder title="Word list" />} />
            <Route path="/words/:id" element={<Placeholder title="Word detail" />} />
            <Route path="/notes" element={<Placeholder title="Notes" />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
