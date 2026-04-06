import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Forecast from './pages/Forecast'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/forecast" element={<Forecast />} />
    </Routes>
  )
}
