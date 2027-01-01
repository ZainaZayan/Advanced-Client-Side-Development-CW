import { QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import '@fontsource/young-serif/latin-400.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import App from './App.tsx'
import { AuthProvider } from './context/AuthProvider.tsx'
import { createQueryClient } from './services/queryClient.ts'

const queryClient = createQueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <HashRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </HashRouter>
    </QueryClientProvider>
  </StrictMode>,
)
