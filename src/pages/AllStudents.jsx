import React, { useEffect, useState } from 'react'
import { Container, TextField, Typography, Grid, Card, CardContent, Box, Dialog, DialogTitle, DialogContent, Paper, Chip, Button, MenuItem, FormControl, InputLabel, Select } from '@mui/material'
import { Search, Visibility, Edit, Delete } from '@mui/icons-material'
import axios from 'axios'
import { API_ENDPOINTS } from '../config/api'

export default function AllStudents(){
  const [students,setStudents]=useState([])
  const [filter,setFilter]=useState('')
  const [selected,setSelected]=useState(null)
  const [open,setOpen]=useState(false)
  const [editMode,setEditMode]=useState(false)
  const [editData,setEditData]=useState({ name:'', email:'', phone:'', department:'', subjects:[] })
  const [allSubjects,setAllSubjects]=useState([])

  useEffect(()=>{
    fetchStudents()
    fetchSubjects()
  },[])

  const fetchSubjects = async()=>{
    try{
      const token = localStorage.getItem('token')
      const res = await axios.get(API_ENDPOINTS.subjects.list,{ headers:{ Authorization:`Bearer ${token}` } })
      setAllSubjects(res.data)
    }catch(e){ console.error(e) }
  }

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

  const viewStudent = (student)=>{
    setSelected(student)
    setEditData({ name: student.name, email: student.email, phone: student.phone, department: student.department, subjects: student.subjects.map(s=>s._id) })
    setEditMode(false)
    setOpen(true)
  }

  const openEditModal = (student)=>{
    setSelected(student)
    setEditData({ name: student.name, email: student.email, phone: student.phone, department: student.department, subjects: student.subjects.map(s=>s._id) })
    setEditMode(true)
    setOpen(true)
  }

  const updateStudent = async()=>{
    console.log('updateStudent (all page) id', selected?._id)
    if(!students.find(s=>s._id === selected?._id)){
      alert('Student not in list any more; refreshing')
      fetchStudents(filter)
      setOpen(false)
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
      await axios.put(`${API_ENDPOINTS.students.list}/${selected._id}`, editData, { headers:{ Authorization:`Bearer ${token}` } })
      setOpen(false)
      fetchStudents(filter)
      alert('Student updated successfully')
    }catch(e){ 
      console.error('updateStudent error', e);
      console.log('error response:', e.response?.data)
      if(e.response?.status === 404){
        alert('Student not found, refreshing')
        fetchStudents(filter)
      } else {
        const msg = e.response?.data?.message || e.message || 'Error updating student'
        alert(msg)
      }
    }
  }

  const deleteStudent = async(id)=>{
    console.log('deleteStudent (all page) id', id)
    if(!students.find(s=>s._id === id)){
      alert('Student already gone; refreshing list')
      fetchStudents(filter)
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
      fetchStudents(filter)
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
      <Box sx={{ display:'flex', alignItems:'center', gap:1, mb:4 }}>
        <Search sx={{ color:'#000', fontSize:32 }} />
        <Typography variant="h4" sx={{ fontWeight:700, color:'#000' }}>All Students</Typography>
      </Box>
      
      <Paper elevation={3} sx={{ p:3, borderRadius:2, mb:4, border:'1px solid #ddd' }}>
        <TextField fullWidth label="Search students..." value={filter} onChange={handleFilter} variant="outlined" placeholder="Search by name, email, phone, or subject..." />
      </Paper>

      {students.length > 0 ? (
        <Grid container spacing={3}>
          {students.map(s=> (
            <Grid item xs={12} sm={6} md={4} key={s._id}>
              <Card elevation={3} sx={{ borderRadius:2, borderTop:'4px solid #000', transition:'transform 0.2s, boxShadow 0.2s', '&:hover':{ transform:'translateY(-4px)', boxShadow:'0 8px 24px rgba(0,0,0,0.15)' } }}>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight:600, color:'#000' }}>{s.name}</Typography>
                  <Typography sx={{ color:'#555', fontSize:'0.9rem', mt:1 }}>📧 {s.email}</Typography>
                  <Typography sx={{ color:'#555', fontSize:'0.9rem', mt:0.5 }}>📱 {s.phone || 'Not provided'}</Typography>
                  <Typography sx={{ color:'#333', fontSize:'0.9rem', mt:0.5 }}>� {s.department || 'Department N/A'}</Typography>
                  <Typography sx={{ color:'#333', fontSize:'0.9rem', mt:0.5 }}>�🎓 {s.semester || 'Semester N/A'}</Typography>
                  <Box sx={{ mt:2, mb:2 }}>
                    {s.subjects.length > 0 ? (
                      <Box sx={{ display:'flex', flexWrap:'wrap', gap:0.5 }}>
                        {s.subjects.map((sub,i)=>(
                          <Chip key={i} label={sub.name} size="small" sx={{ background:'#333', color:'white' }} />
                        ))}
                      </Box>
                    ) : (
                      <Typography sx={{ fontSize:'0.85rem', color:'#999' }}>No subjects assigned</Typography>
                    )}
                    {s.paymentImage ? (
                      <Box sx={{ mt:1 }}>
                        <Typography sx={{ fontSize:'0.85rem', color:'#555', mb:1 }}>Payment Screenshot</Typography>
                        <img src={s.paymentImage} alt="payment" style={{ maxWidth: '100%', maxHeight: 120, borderRadius:6 }} />
                      </Box>
                    ) : null}
                  </Box>
                  <Box sx={{ display:'flex', gap:1 }}>
                    <Button size="small" variant="contained" startIcon={<Visibility />} onClick={()=>viewStudent(s)} sx={{ background:'#000', color:'white', flex:1 }}>View</Button>
                    <Button size="small" variant="outlined" startIcon={<Edit />} onClick={()=>openEditModal(s)} sx={{ flex:1 }}>Edit</Button>
                    <Button size="small" variant="outlined" color="error" startIcon={<Delete />} onClick={()=>deleteStudent(s._id)} sx={{ flex:1 }}>Delete</Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Paper sx={{ p:4, textAlign:'center', border:'1px solid #ddd' }}>
          <Typography sx={{ color:'#999', fontSize:'1.1rem' }}>No students found</Typography>
        </Paper>
      )}

      <Dialog open={open} onClose={()=>setOpen(false)} maxWidth="sm" fullWidth>
        {selected && (
          <>
            <DialogTitle sx={{ background:'#000', color:'white', fontWeight:600 }}>
              {editMode ? 'Edit Student' : selected.name}
            </DialogTitle>
            <DialogContent sx={{ mt:2 }}>
              {editMode ? (
                <Box sx={{ display:'flex', flexDirection:'column', gap:2 }}>
                  <TextField fullWidth label="Name" value={editData.name} onChange={(e)=>setEditData({...editData, name:e.target.value})} />
                  <TextField fullWidth label="Email" value={editData.email} onChange={(e)=>setEditData({...editData, email:e.target.value})} />
                  <TextField fullWidth label="Phone" value={editData.phone} onChange={(e)=>setEditData({...editData, phone:e.target.value})} />
                  <TextField fullWidth label="Department" value={editData.department} onChange={(e)=>setEditData({...editData, department:e.target.value})} />
                  <FormControl fullWidth>
                    <InputLabel>Subjects</InputLabel>
                    <Select multiple label="Subjects" value={editData.subjects} onChange={(e)=>setEditData({...editData, subjects:typeof e.target.value === 'string' ? e.target.value.split(',') : e.target.value})}>
                      {allSubjects.map(s=> <MenuItem key={s._id} value={s._id}>{s.name}</MenuItem>)}
                    </Select>
                  </FormControl>
                  <Box sx={{ display:'flex', gap:2 }}>
                    <Button fullWidth variant="contained" onClick={updateStudent} sx={{ background:'#000', color:'white' }}>Save Changes</Button>
                    <Button fullWidth variant="outlined" onClick={()=>setOpen(false)}>Cancel</Button>
                  </Box>
                </Box>
              ) : (
                <Box sx={{ display:'flex', flexDirection:'column', gap:2 }}>
                  <Box>
                    <Typography sx={{ color:'#555', fontSize:'0.9rem', fontWeight:600 }}>Email</Typography>
                    <Typography sx={{ color:'#000' }}>{selected.email}</Typography>
                  </Box>
                  <Box>
                    <Typography sx={{ color:'#555', fontSize:'0.9rem', fontWeight:600 }}>Phone</Typography>
                    <Typography sx={{ color:'#000' }}>{selected.phone || 'Not provided'}</Typography>
                  </Box>
                  <Box>
                    <Typography sx={{ color:'#555', fontSize:'0.9rem', fontWeight:600 }}>Department</Typography>
                    <Typography sx={{ color:'#000' }}>{selected.department || 'N/A'}</Typography>
                  </Box>
                  <Box>
                    <Typography sx={{ color:'#555', fontSize:'0.9rem', fontWeight:600 }}>Semester</Typography>
                    <Typography sx={{ color:'#000' }}>{selected.semester || 'N/A'}</Typography>
                  </Box>
                  <Box>
                    <Typography sx={{ color:'#555', fontSize:'0.9rem', fontWeight:600, mb:1 }}>Subjects</Typography>
                    {selected.subjects.length > 0 ? (
                      <Box sx={{ display:'flex', flexWrap:'wrap', gap:1 }}>
                        {selected.subjects.map((sub,i)=>(
                          <Chip key={i} label={sub.name} sx={{ background:'#333', color:'white' }} />
                        ))}
                      </Box>
                    ) : (
                      <Typography sx={{ color:'#999' }}>No subjects assigned</Typography>
                    )}
                    {selected.paymentImage ? (
                      <Box sx={{ mt:2 }}>
                        <Typography sx={{ color:'#555', fontSize:'0.9rem', fontWeight:600 }}>Payment Screenshot</Typography>
                        <img src={selected.paymentImage} alt="payment" style={{ width:'100%', borderRadius:6, marginTop:8 }} />
                      </Box>
                    ) : null}
                  </Box>
                </Box>
              )}
            </DialogContent>
          </>
        )}
      </Dialog>
    </Container>
  )
}
