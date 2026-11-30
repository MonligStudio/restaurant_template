import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/cinzel/wght.css'
import './styles/main.css'
import './styles/menu.css'
import MenuPage from './MenuPage'

createRoot(document.getElementById('root')).render(<MenuPage />)
