import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App'
import { AuthProvider } from './context/AuthContext'
import { MetricsProvider } from './context/MetricsContext'
import { WebSocketProvider } from './context/WebSocketContext'
import './styles/globals.css'

const savedTheme = localStorage.getItem('aimon-theme')
document.documentElement.dataset.theme = savedTheme === 'dark' ? 'dark' : 'light'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <MetricsProvider>
            <WebSocketProvider>
              <App />
            </WebSocketProvider>
          </MetricsProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>,
)
