import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ChakraProvider } from '@chakra-ui/react' // 1. Import the provider
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChakraProvider> {/* 2. Wrap your App component */}
      <App />
    </ChakraProvider>
  </StrictMode>,
)