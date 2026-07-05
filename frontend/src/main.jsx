import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AppContextProvider from './context/AppContext.jsx'
import SmoothScrollProvider from './components/animations/SmoothScrollProvider.jsx'

document.documentElement.classList.add('dark')

// Always start at the top on reload — restored scroll positions break
// the hero entrance and scroll-triggered reveals.
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}
window.scrollTo(0, 0)

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppContextProvider>
      <SmoothScrollProvider>
        <App />
      </SmoothScrollProvider>
    </AppContextProvider>
  </BrowserRouter>,
)
