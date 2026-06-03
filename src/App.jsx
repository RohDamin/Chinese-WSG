import { Navigate, Route, Routes } from 'react-router-dom'
import { AppDataProvider } from './context/AppDataContext'
import DashboardPage from './pages/DashboardPage'
import WordModePage from './pages/WordModePage'
import SentenceModePage from './pages/SentenceModePage'
import GrammarModePage from './pages/GrammarModePage'

function App() {
  return (
    <AppDataProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/word/:id" element={<WordModePage />} />
          <Route path="/sentence/:id" element={<SentenceModePage />} />
          <Route path="/grammar/:id" element={<GrammarModePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </AppDataProvider>
  )
}

export default App
