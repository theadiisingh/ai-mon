import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useAuth } from './hooks/useAuth'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import ApiDetailPage from './pages/ApiDetailPage'
import AddApiPage from './pages/AddApiPage'
import Layout from './components/layout/Layout'

function App() {
  const { isAuthenticated, loading } = useAuth()
  
  // Also check token directly to ensure proper auth state detection
  const hasToken = typeof window !== 'undefined' && !!localStorage.getItem('access_token')

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="app-stage flex min-h-screen items-center justify-center">
        <div className="liquid-glass flex items-center gap-3 rounded-full px-5 py-3 text-sm font-semibold text-content-secondary">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-content-tertiary/30 border-t-content-primary" />
          Opening workspace
        </div>
      </div>
    )
  }
  
  // Use both user state and token for authentication check
  const isAuth = isAuthenticated || hasToken

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10B981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 5000,
            iconTheme: {
              primary: '#EF4444',
              secondary: '#fff',
            },
          },
        }}
      />
      <Routes>
        <Route path="/login" element={!isAuth ? <LoginPage /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!isAuth ? <RegisterPage /> : <Navigate to="/dashboard" />} />
        
        <Route path="/" element={isAuth ? <Layout /> : <Navigate to="/login" />}>
          <Route index element={<Navigate to="/dashboard" />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="apis/new" element={<AddApiPage />} />
          <Route path="apis/:id" element={<ApiDetailPage />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </>
  )
}

export default App
