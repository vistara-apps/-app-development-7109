import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { ClipProvider } from './contexts/ClipContext'
import AppShell from './components/layout/AppShell'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import ClipsPage from './pages/ClipsPage'
import SettingsPage from './pages/SettingsPage'
import PricingPage from './pages/PricingPage'

function App() {
  return (
    <AuthProvider>
      <ClipProvider>
        <AppShell>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/clips" element={<ClipsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/pricing" element={<PricingPage />} />
          </Routes>
        </AppShell>
      </ClipProvider>
    </AuthProvider>
  )
}

export default App