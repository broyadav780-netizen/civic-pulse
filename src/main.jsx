import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import './styles.css'
import './otp.css'
import App from './App'
import { AuthProvider } from './auth/AuthContext'
const Router = import.meta.env.VITE_CIVICPULSE_DEMO === 'true' ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')).render(<React.StrictMode><Router><AuthProvider><App /></AuthProvider></Router></React.StrictMode>)
