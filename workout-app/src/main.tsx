import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { WorkoutStoreProvider } from './hooks/useWorkoutStore'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WorkoutStoreProvider>
      <App />
    </WorkoutStoreProvider>
  </StrictMode>
)
