import React, { useState } from 'react'
import { Container, TextField, Button, Box, Paper, Typography, Alert } from '@mui/material'
import { AdminPanelSettings } from '@mui/icons-material'
import axios from 'axios'
import { API_ENDPOINTS } from '../config/api'

export default function AddAdmin(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [msg,setMsg]=useState('')
  const [err,setErr]=useState('')
  
  const submit=async()=>{
    if(!name.trim() || !email.trim() || !password.trim()){
      setErr('All fields required')
      return
    }
    try{
      const token = localStorage.getItem('token')
      await axios.post(API_ENDPOINTS.admin.add,{ name, email, password },{ headers:{ Authorization:`Bearer ${token}` } })
      setMsg('Admin added successfully')
      setErr('')
      setName(''); setEmail(''); setPassword('')
      setTimeout(()=>setMsg(''), 3000)
    }catch(e){ setErr(e.response?.data?.message || 'Error adding admin') }
  }
  
  return (
    <Container maxWidth="sm" sx={{ py:4 }}>
      <Paper elevation={3} sx={{ p:4, borderRadius:2, border:'1px solid #ddd' }}>
        <Box sx={{ display:'flex', alignItems:'center', gap:1, mb:3 }}>
          <AdminPanelSettings sx={{ color:'#000', fontSize:32 }} />
          <Typography variant="h5" sx={{ fontWeight:600, color:'#000' }}>Add New Admin</Typography>
        </Box>
        {msg && <Alert severity="success" sx={{ mb:2 }}>{msg}</Alert>}
        {err && <Alert severity="error" sx={{ mb:2 }}>{err}</Alert>}
        <Box sx={{ display:'flex', flexDirection:'column', gap:2 }}>
          <TextField fullWidth label="Full Name" value={name} onChange={e=>setName(e.target.value)} variant="outlined" />
          <TextField fullWidth label="Email" value={email} onChange={e=>setEmail(e.target.value)} variant="outlined" />
          <TextField fullWidth label="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} variant="outlined" />
          <Button fullWidth variant="contained" onClick={submit} sx={{ mt:2, py:1.5, background:'#000', color:'white' }}>Add Admin</Button>
        </Box>
      </Paper>
    </Container>
  )
}
