import React, { useEffect, useState } from 'react'
import { Container, Typography, Grid, Paper, Box } from '@mui/material'
import { People, Book } from '@mui/icons-material'
import axios from 'axios'
import { Bar, Pie } from 'react-chartjs-2'
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend, ArcElement } from 'chart.js'
import { API_ENDPOINTS } from '../config/api'

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend, ArcElement)

export default function Dashboard(){
  const [stats,setStats]=useState({ total:0, bySubject:[] })

  useEffect(()=>{
    const t = async ()=>{
      try{
        const token = localStorage.getItem('token')
        const res = await axios.get(API_ENDPOINTS.students.stats,{ headers:{ Authorization:`Bearer ${token}` } })
        setStats(res.data)
      }catch(e){ console.error(e) }
    }
    t()
  },[])

  const barData = {
    labels: stats.bySubject.length > 0 ? stats.bySubject.map(s=>s.subject) : ['No data'],
    datasets:[{ label:'Students per Subject', data: stats.bySubject.length > 0 ? stats.bySubject.map(s=>s.count) : [0], backgroundColor:'#444', borderRadius:8, borderSkipped:false }]
  }

  const pieData = {
    labels: stats.bySubject.length > 0 ? stats.bySubject.map(s=>s.subject) : ['No data'],
    datasets:[{
      label:'Distribution',
      data: stats.bySubject.length > 0 ? stats.bySubject.map(s=>s.count) : [0],
      backgroundColor:['#000', '#333', '#555', '#777', '#999', '#bbb', '#ddd'],
      borderColor:'white',
      borderWidth:2
    }]
  }

  return (
    <Container maxWidth="xl" sx={{ py:4 }}>
      <Typography variant="h4" sx={{ fontWeight:700, mb:4, color:'#000' }}>Dashboard</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={3} sx={{ p:3, background:'#000', color:'white', borderRadius:2 }}>
            <Box sx={{ display:'flex', alignItems:'center', gap:2 }}>
              <People sx={{ fontSize:40 }} />
              <Box>
                <Typography sx={{ fontSize:'0.9rem', opacity:0.9 }}>Total Students</Typography>
                <Typography variant="h3" sx={{ fontWeight:700 }}>{stats.total}</Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={3} sx={{ p:3, background:'#333', color:'white', borderRadius:2 }}>
            <Box sx={{ display:'flex', alignItems:'center', gap:2 }}>
              <Book sx={{ fontSize:40 }} />
              <Box>
                <Typography sx={{ fontSize:'0.9rem', opacity:0.9 }}>Total Subjects</Typography>
                <Typography variant="h3" sx={{ fontWeight:700 }}>{stats.bySubject.length}</Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p:3, borderRadius:2, border:'1px solid #ddd' }}>
            <Typography variant="h6" sx={{ fontWeight:600, mb:2, color:'#000' }}>📊 Students by Subject (Bar Chart)</Typography>
            {stats.bySubject.length > 0 ? <Bar data={barData} options={{ responsive:true, plugins:{ legend:{ display:true } } }} /> : <Typography sx={{ textAlign:'center', py:3, color:'#999' }}>No data</Typography>}
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p:3, borderRadius:2, border:'1px solid #ddd' }}>
            <Typography variant="h6" sx={{ fontWeight:600, mb:2, color:'#000' }}>🥧 Distribution (Pie Chart)</Typography>
            {stats.bySubject.length > 0 ? <Pie data={pieData} options={{ responsive:true, plugins:{ legend:{ position:'bottom' } } }} /> : <Typography sx={{ textAlign:'center', py:3, color:'#999' }}>No data</Typography>}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}
