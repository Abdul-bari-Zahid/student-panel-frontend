import React, { useState } from 'react'
import { Container, TextField, Button, Box, Paper, Typography, Alert } from '@mui/material'
import { Book } from '@mui/icons-material'
import axios from 'axios'
import { API_ENDPOINTS } from '../config/api'

export default function AddSubject(){
  const [name,setName]=useState('')
  const [msg,setMsg]=useState('')
  const [err,setErr]=useState('')
  const submit=async()=>{
    if(!name.trim()){ setErr('Subject name required'); return }
    try{
      const token = localStorage.getItem('token')
      await axios.post(API_ENDPOINTS.subjects.list,{ name },{ headers:{ Authorization:`Bearer ${token}` } })
      setMsg('Subject added successfully')
      setErr('')
      setName('')
      setTimeout(()=>setMsg(''), 3000)
    }catch(e){ setErr(e.response?.data?.message || 'Error adding subject') }
  }
  return (
    <Container maxWidth="sm" sx={{ py:4 }}>
      <Paper elevation={3} sx={{ p:4, borderRadius:2, border:'1px solid #ddd' }}>
        <Box sx={{ display:'flex', alignItems:'center', gap:1, mb:3 }}>
          <Book sx={{ color:'#000', fontSize:32 }} />
          <Typography variant="h5" sx={{ fontWeight:600, color:'#000' }}>Add New Subject</Typography>
        </Box>
        {msg && <Alert severity="success" sx={{ mb:2 }}>{msg}</Alert>}
        {err && <Alert severity="error" sx={{ mb:2 }}>{err}</Alert>}
        <TextField fullWidth label="Subject Name" value={name} onChange={e=>setName(e.target.value)} variant="outlined" placeholder="e.g., Mathematics" />
        <Button fullWidth variant="contained" onClick={submit} sx={{ mt:3, py:1.5, background:'#000', color:'white' }}>Add Subject</Button>
      </Paper>
    </Container>
  )
}
