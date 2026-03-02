import React from 'react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { useNavigate, useLocation } from 'react-router-dom'
import { Box } from '@mui/material'

export default function Nav(){
  const nav = useNavigate()
  const loc = useLocation()
  const logout = ()=>{ localStorage.removeItem('token'); nav('/') }
  
  const isActive = (path)=> loc.pathname === path
  
  return (
    <AppBar position="sticky" sx={{ background:'#000' }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight:700, cursor:'pointer', color:'white' }} onClick={()=>nav('/dashboard')}>
           Student Admin
        </Typography>
        <Box sx={{ display:'flex', gap:0.5 }}>
          <Button sx={{ color:'white', fontWeight: isActive('/dashboard') ? 700 : 500, borderBottom: isActive('/dashboard') ? '3px solid white' : 'none', borderRadius:0 }} onClick={()=>nav('/dashboard')}>Dashboard</Button>
          <Button sx={{ color:'white', fontWeight: isActive('/students') ? 700 : 500, borderBottom: isActive('/students') ? '3px solid white' : 'none', borderRadius:0 }} onClick={()=>nav('/students')}>All Students</Button>
          <Button sx={{ color:'white', fontWeight: isActive('/students/add') ? 700 : 500, borderBottom: isActive('/students/add') ? '3px solid white' : 'none', borderRadius:0 }} onClick={()=>nav('/students/add')}>Add Student</Button>
          <Button sx={{ color:'white', fontWeight: isActive('/subjects/add') ? 700 : 500, borderBottom: isActive('/subjects/add') ? '3px solid white' : 'none', borderRadius:0 }} onClick={()=>nav('/subjects/add')}>Add Subject</Button>
          <Button sx={{ color:'white', fontWeight: isActive('/admins/add') ? 700 : 500, borderBottom: isActive('/admins/add') ? '3px solid white' : 'none', borderRadius:0 }} onClick={()=>nav('/admins/add')}>Add Admin</Button>
          <Button sx={{ color:'white', fontWeight:500 }} onClick={logout}>Logout</Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
