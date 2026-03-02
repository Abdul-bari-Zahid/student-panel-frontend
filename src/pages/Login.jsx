import React, { useState } from 'react'
import { TextField, Button, Container, Box, Typography, Paper, Alert } from '@mui/material'
import { Lock } from '@mui/icons-material'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { API_ENDPOINTS } from '../config/api'

export default function Login(){
  const [email,setEmail]=useState('admin@example.com')
  const [password,setPassword]=useState('Admin@123')
  const [err,setErr]=useState('')
  const [loading,setLoading]=useState(false)
  const nav = useNavigate()

  const submit=async()=>{
    if(!email || !password){ setErr('All fields required'); return }
    setLoading(true)
    try{
      const res = await axios.post(API_ENDPOINTS.auth.login, { email, password })
      localStorage.setItem('token', res.data.token)
      setErr('')
      nav('/dashboard')
    }catch(e){ setErr('Invalid credentials') }
    setLoading(false)
  }

  return (
    <Box sx={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#f5f5f5' }}>
      <Container maxWidth="sm">
        <Paper elevation={8} sx={{ p:4, borderRadius:2, border:'2px solid #000' }}>
          <Box sx={{ display:'flex', flexDirection:'column', alignItems:'center', gap:3 }}>
            <Box sx={{ p:2, borderRadius:'50%', background:'#000', color:'white', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Lock sx={{ fontSize:40 }} />
            </Box>
            <Typography variant="h4" sx={{ fontWeight:600, color:'#000' }}>Admin Login</Typography>
            {err && <Alert severity="error">{err}</Alert>}
            <TextField fullWidth label="Email" value={email} onChange={e=>setEmail(e.target.value)} variant="outlined" />
            <TextField fullWidth label="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} variant="outlined" />
            <Button fullWidth variant="contained" onClick={submit} disabled={loading} sx={{ py:1.5, background:'#000', color:'white', fontSize:'1rem', fontWeight:600 }}>Login</Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  )
}
