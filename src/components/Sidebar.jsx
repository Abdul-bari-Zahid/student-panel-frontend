import React from 'react'
import { Box, List, ListItem, ListItemIcon, ListItemText, IconButton, Divider, Typography } from '@mui/material'
import { Menu, Close, Dashboard, People, PersonAdd, Book, AdminPanelSettings, Logout } from '@mui/icons-material'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Sidebar({ open, setOpen }){
  const nav = useNavigate()
  const loc = useLocation()
  
  const isActive = (path) => loc.pathname === path
  const logout = () => { localStorage.removeItem('token'); nav('/') }

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: <Dashboard /> },
    { label: 'All Students', path: '/students', icon: <People /> },
    { label: 'Add Student', path: '/students/add', icon: <PersonAdd /> },
    { label: 'Add Subject', path: '/subjects/add', icon: <Book /> },
    { label: 'Add Admin', path: '/admins/add', icon: <AdminPanelSettings /> },
  ]

  const handleToggle = () => {
    setOpen(!open)
  }

  const handleNavigate = (path) => {
    nav(path)
    setOpen(false)
  }

  const SIDEBAR_WIDTH = 280

  return (
    <>
      <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, height: 60, background:'#f5f5f5', borderBottom: '1px solid #ddd', display:'flex', alignItems:'center', zIndex: 1200 }}>
        <IconButton onClick={handleToggle} sx={{ color: '#000', ml: 2 }}>
          {open ? <Close /> : <Menu />}
        </IconButton>
        <Typography variant="h6" sx={{ ml: 2, fontWeight: 700, color: '#000' }}> Student Admin</Typography>
      </Box>

      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: SIDEBAR_WIDTH,
          height: '100vh',
          background: 'white',
          boxShadow: open ? '2px 0 8px rgba(0,0,0,0.2)' : 'none',
          transform: open ? 'translateX(0px)' : `translateX(${-SIDEBAR_WIDTH}px)`,
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          zIndex: 1100,
          overflow: 'auto',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Box sx={{ p: 2, background:'#000', color:'white' }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}> Admin Panel</Typography>
        </Box>
        <List sx={{ flex: 1, pt: 2 }}>
          {menuItems.map((item) => (
            <ListItem
              button
              key={item.path}
              onClick={() => handleNavigate(item.path)}
              sx={{
                mx: 1,
                mb: 1,
                borderRadius: 1,
                background: isActive(item.path) ? '#000' : 'transparent',
                color: isActive(item.path) ? 'white' : '#333',
                '&:hover': { background: isActive(item.path) ? '#000' : '#f0f0f0' },
                fontWeight: isActive(item.path) ? 600 : 400,
                cursor: 'pointer',
              }}
            >
              <ListItemIcon sx={{ color: isActive(item.path) ? 'white' : '#000', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
        </List>
        <Divider sx={{ my: 1 }} />
        <ListItem
          button
          onClick={logout}
          sx={{
            m: 1,
            borderRadius: 1,
            color: '#d32f2f',
            '&:hover': { background: '#ffebee' },
            cursor: 'pointer',
          }}
        >
          <ListItemIcon sx={{ color: '#d32f2f', minWidth: 40 }}>
            <Logout />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItem>
      </Box>

      {open && (
        <Box 
          sx={{ 
            position: 'fixed', 
            top: 0, 
            left: SIDEBAR_WIDTH, 
            right: 0, 
            bottom: 0, 
            background: 'rgba(0,0,0,0.5)', 
            zIndex: 1050,
            cursor: 'pointer'
          }} 
          onClick={handleToggle}
        />
      )}
    </>
  )
}
