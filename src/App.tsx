import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ResumeGen from './pages/ResumeGen'

const App = () => {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-blue-100 dark:from-gray-900 dark:to-slate-800">
      <main className="container mx-auto">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/resume-gen" element={<ResumeGen />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
