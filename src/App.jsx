import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Box } from '@mui/material'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AddStudent from './pages/AddStudent'
import AllStudents from './pages/AllStudents'
import AddSubject from './pages/AddSubject'
import AddAdmin from './pages/AddAdmin'
import Sidebar from './components/Sidebar'
import PublicSubmit from './pages/PublicSubmit'

function App(){
  const token = localStorage.getItem('token')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  
  return (
    <Box>
      {token ? (
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
          <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
          <Box sx={{ flex: 1, pt: 8, width: '100%' }}>
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/students" element={<AllStudents />} />
              <Route path="/students/add" element={<AddStudent />} />
              <Route path="/subjects/add" element={<AddSubject />} />
              <Route path="/admins/add" element={<AddAdmin />} />
              <Route path="/" element={<Navigate to="/dashboard" />} />
            </Routes>
          </Box>
        </Box>
      ) : (
        <Routes>
          <Route path="/" element={<PublicSubmit />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      )}
    </Box>
  )
}

export default App
