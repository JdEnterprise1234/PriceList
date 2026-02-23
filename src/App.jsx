import { Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Showcase from './components/Showcase'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/showcase/:category" element={<Showcase />} />
    </Routes>
  )
}

export default App
