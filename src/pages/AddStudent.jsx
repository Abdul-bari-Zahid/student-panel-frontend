import React, { useEffect, useState } from 'react'
import { Container, TextField, Button, Box, Paper, Typography, Alert, MenuItem, Grid, Card, CardContent, FormControl, InputLabel, Select, Dialog, DialogTitle, DialogContent, Chip } from '@mui/material'
import { PersonAdd, Search, Edit, Delete } from '@mui/icons-material'
import axios from 'axios'
import { API_ENDPOINTS } from '../config/api'

export default function AddStudent(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [phone,setPhone]=useState('')
  const [subjects,setSubjects]=useState([])
  const [sel,setSel]=useState([])
  const [allSubjects,setAllSubjects]=useState([])
  const [students,setStudents]=useState([])
  const [filter,setFilter]=useState('')
  const [department,setDepartment]=useState('')
  const [err,setErr]=useState('')
  const [msg,setMsg]=useState('')
  const [editOpen,setEditOpen]=useState(false)
  const [editData,setEditData]=useState({ id:'', name:'', email:'', phone:'', department:'', subjects:[] })

  useEffect(()=>{
    const load = async()=>{
      try{
        const res = await axios.get(API_ENDPOINTS.subjects.list)
        setAllSubjects(res.data)
        await fetchStudents()
      }catch(e){ console.error(e) }
    }
    load()
  },[])

  const fetchStudents = async(q='')=>{
    try{
      const token = localStorage.getItem('token')
      const res = await axios.get(`${API_ENDPOINTS.students.list}?q=${q}`,{ headers:{ Authorization:`Bearer ${token}` } })
      setStudents(res.data)
    }catch(e){ console.error(e) }
  }

  const handleFilter = (e)=>{
    setFilter(e.target.value)
    fetchStudents(e.target.value)
  }

  const submit=async()=>{
    if(!name.trim() || !email.trim()){ setErr('Name and email required'); return }
    // If department is not set, but subject is selected, set department to first selected subject
    if(!department && sel.length > 0 && allSubjects.length > 0){
      const firstSub = allSubjects.find(s => s._id === sel[0]);
      if(firstSub) setDepartment(firstSub.name);
    }
    try{
      const token = localStorage.getItem('token')
      await axios.post(API_ENDPOINTS.students.list,{ name, email, phone, department, subjects: sel },{ headers:{ Authorization:`Bearer ${token}` } })
      setMsg('Student added successfully')
      setErr('')
      setName(''); setEmail(''); setPhone(''); setDepartment(''); setSel([])
      await fetchStudents(filter)
      setTimeout(()=>setMsg(''), 3000)
    }catch(e){ setErr(e.response?.data?.message || 'Error adding student') }
  }

  const editStudent = (student)=>{
    setEditData({ id: student._id, name: student.name, email: student.email, phone: student.phone, department: student.department, subjects: student.subjects.map(s=>s._id) })
    setEditOpen(true)
  }

  const updateStudent = async()=>{
    console.log('updateStudent called with id', editData.id)
    // guard: ensure student still in current list
    if(!students.find(s=>s._id === editData.id)){
      alert('Student seems to have been removed; refreshing list')
      await fetchStudents(filter)
      setEditOpen(false)
      return
    }
    try{
      if(!editData.name.trim() || !editData.email.trim()){ alert('Name and email required'); return }
      const token = localStorage.getItem('token')
      console.log('token for update:', token)
      console.log('token type:', typeof token, 'token length:', token?.length)
      if(!token){
        alert('Session expired, please login again')
        window.location.href = '/'
        return
      }
      await axios.put(`${API_ENDPOINTS.students.list}/${editData.id}`, { name: editData.name, email: editData.email, phone: editData.phone, department: editData.department, subjects: editData.subjects }, { headers:{ Authorization:`Bearer ${token}` } })
      setEditOpen(false)
      await fetchStudents(filter)
      alert('Student updated successfully')
    }catch(e){ 
      console.error('updateStudent error', e);
      console.log('error response:', e.response?.data)
      if(e.response?.status === 404){
        alert('Student not found, refreshing list')
        fetchStudents(filter)
      } else {
        const msg = e.response?.data?.message || e.message || 'Error updating student'
        alert(msg)
      }
    }
  }

  const deleteStudent = async(id)=>{
    console.log('deleteStudent called id', id)
    // guard: student should still exist in state
    if(!students.find(s=>s._id === id)){
      alert('Student not present in list any more; refreshing')
      await fetchStudents(filter)
      return
    }
    if(!window.confirm('Delete this student?')) return
    try{
      const token = localStorage.getItem('token')
      console.log('token for delete:', token)
      console.log('token type:', typeof token, 'token length:', token?.length)
      if(!token){
        alert('Session expired, please login again')
        window.location.href = '/'
        return
      }
      await axios.delete(`${API_ENDPOINTS.students.list}/${id}`, { headers:{ Authorization:`Bearer ${token}` } })
      await fetchStudents(filter)
      alert('Student deleted successfully')
    }catch(e){ 
      console.error('deleteStudent error', e);
      console.log('error response:', e.response?.data)
      if(e.response?.status === 404){
        alert('Student not found (maybe already removed); refreshing')
        fetchStudents(filter)
      } else {
        const msg = e.response?.data?.message || e.message || 'Error deleting student'
        alert(msg)
      }
    }
  }

  return (
    <Container maxWidth="lg" sx={{ py:4 }}>
      <Paper elevation={3} sx={{ p:4, borderRadius:2, mb:4, border:'1px solid #ddd' }}>
        <Box sx={{ display:'flex', alignItems:'center', gap:1, mb:3 }}>
          <PersonAdd sx={{ color:'#000', fontSize:32 }} />
          <Typography variant="h5" sx={{ fontWeight:600, color:'#000' }}>Add Student</Typography>
        </Box>
        {msg && <Alert severity="success" sx={{ mb:2 }}>{msg}</Alert>}
        {err && <Alert severity="error" sx={{ mb:2 }}>{err}</Alert>}
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}><TextField fullWidth label="Full Name" value={name} onChange={e=>setName(e.target.value)} variant="outlined" /></Grid>
          <Grid item xs={12} sm={6}><TextField fullWidth label="Email" value={email} onChange={e=>setEmail(e.target.value)} variant="outlined" /></Grid>
          <Grid item xs={12} sm={6}><TextField fullWidth label="Phone Number" value={phone} onChange={e=>setPhone(e.target.value)} variant="outlined" /></Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Department</InputLabel>
              <Select
                label="Department"
                value={department}
                onChange={e => setDepartment(e.target.value)}
              >
                {allSubjects.map(s => (
                  <MenuItem key={s._id} value={s.name}>{s.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Subjects</InputLabel>
              <Select multiple label="Subjects" value={sel} onChange={(e)=>setSel(typeof e.target.value === 'string' ? e.target.value.split(',') : e.target.value)}>
                {allSubjects.map(s=> <MenuItem key={s._id} value={s._id}>{s.name}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <Button fullWidth variant="contained" onClick={submit} sx={{ py:1.5, background:'#000', color:'white', fontWeight:600 }}>Add Student</Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Small Login Button bottom right */}
      <Box sx={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9999 }}>
        <Button
          variant="outlined"
          size="small"
          sx={{ borderRadius: 20, fontSize: '0.8rem', px: 2, boxShadow: 2 }}
          href="/login"
        >
          Login
        </Button>
      </Box>

      <Paper elevation={3} sx={{ p:4, borderRadius:2, border:'1px solid #ddd' }}>
        <Box sx={{ display:'flex', alignItems:'center', gap:1, mb:3 }}>
          <Search sx={{ color:'#000' }} />
          <Typography variant="h6" sx={{ fontWeight:600, color:'#000' }}>Filter Students</Typography>
        </Box>
        <TextField fullWidth label="Search by name, email, phone, or subject" value={filter} onChange={handleFilter} variant="outlined" placeholder="Type to search..." sx={{ mb:3 }} />
        
        {students.length > 0 ? (
          <Grid container spacing={2}>
            {students.map(s=> (
              <Grid item xs={12} sm={6} md={4} key={s._id}>
                <Card elevation={2} sx={{ borderRadius:1.5, borderLeft:'4px solid #000' }}>
                  <CardContent>
                    <Typography variant="subtitle1" sx={{ fontWeight:600, color:'#000' }}>{s.name}</Typography>
                    <Typography sx={{ color:'#555', fontSize:'0.9rem', mt:0.5 }}>📧 {s.email}</Typography>
                    <Typography sx={{ color:'#555', fontSize:'0.9rem' }}>📱 {s.phone || 'N/A'}</Typography>
                    <Typography sx={{ color:'#333', fontSize:'0.85rem', mt:1, fontWeight:500 }}>
                      📚 {s.subjects.length > 0 ? s.subjects.map(sub=>sub.name).join(', ') : 'No subjects'}
                    </Typography>
                    <Box sx={{ display:'flex', gap:1, mt:2 }}>
                      <Button size="small" variant="outlined" startIcon={<Edit />} onClick={()=>editStudent(s)} sx={{ flex:1, fontSize:'0.75rem' }}>Edit</Button>
                      <Button size="small" variant="outlined" color="error" startIcon={<Delete />} onClick={()=>deleteStudent(s._id)} sx={{ flex:1, fontSize:'0.75rem' }}>Delete</Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Typography sx={{ textAlign:'center', py:4, color:'#999' }}>No students found</Typography>
        )}
      </Paper>

      <Dialog open={editOpen} onClose={()=>setEditOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ background:'#000', color:'white', fontWeight:600 }}>Edit Student</DialogTitle>
        <DialogContent sx={{ mt:2 }}>
          <Box sx={{ display:'flex', flexDirection:'column', gap:2 }}>
            <TextField fullWidth label="Name" value={editData.name} onChange={(e)=>setEditData({...editData, name:e.target.value})} />
            <TextField fullWidth label="Email" value={editData.email} onChange={(e)=>setEditData({...editData, email:e.target.value})} />
            <TextField fullWidth label="Phone" value={editData.phone} onChange={(e)=>setEditData({...editData, phone:e.target.value})} />
            <TextField fullWidth label="Department" value={editData.department} onChange={(e)=>setEditData({...editData, department:e.target.value})} />
            <FormControl fullWidth sx={{ mt: 1 }}>
              <InputLabel>Department</InputLabel>
              <Select
                label="Department"
                value={editData.department}
                onChange={e => setEditData({ ...editData, department: e.target.value })}
              >
                {allSubjects.map(s => (
                  <MenuItem key={s._id} value={s.name}>{s.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Subjects</InputLabel>
              <Select multiple label="Subjects" value={editData.subjects} onChange={(e)=>setEditData({...editData, subjects:typeof e.target.value === 'string' ? e.target.value.split(',') : e.target.value})}>
                {allSubjects.map(s=> <MenuItem key={s._id} value={s._id}>{s.name}</MenuItem>)}
              </Select>
            </FormControl>
            <Box sx={{ display:'flex', gap:2 }}>
              <Button fullWidth variant="contained" onClick={updateStudent} sx={{ background:'#000', color:'white' }}>Save Changes</Button>
              <Button fullWidth variant="outlined" onClick={()=>setEditOpen(false)}>Cancel</Button>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
    </Container>
  )
}
