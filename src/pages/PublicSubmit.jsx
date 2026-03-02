import React, { useState } from 'react'
import { Container, TextField, Button, Box, Paper, Typography, Alert, Grid } from '@mui/material'
import axios from 'axios'
import { API_ENDPOINTS } from '../config/api'
import { Link } from 'react-router-dom'
const CLOUDINARY_URL = 'https://api.cloudinary.com/v1_1';

export default function PublicSubmit(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [phone,setPhone]=useState('')
  const [department,setDepartment]=useState('')
  const [semester,setSemester]=useState('')
  const [paymentFile,setPaymentFile]=useState(null)
  const [msg,setMsg]=useState('')
  const [err,setErr]=useState('')
  const [uploading,setUploading]=useState(false)

  const toBase64 = (file) => new Promise((res, rej)=>{
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => res(reader.result)
    reader.onerror = err => rej(err)
  })

  const resizeImage = (file, maxWidth = 1024, quality = 0.8) => new Promise((resolve, reject) => {
    const img = document.createElement('img')
    const reader = new FileReader()
    reader.onload = (e) => {
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const ratio = img.width / img.height
        let width = img.width
        let height = img.height
        if (width > maxWidth) {
          width = maxWidth
          height = Math.round(maxWidth / ratio)
        }
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, width, height)
        const mime = 'image/jpeg'
        const dataUrl = canvas.toDataURL(mime, quality)
        resolve(dataUrl)
      }
      img.onerror = (err) => reject(err)
      img.src = e.target.result
    }
    reader.onerror = err => reject(err)
    reader.readAsDataURL(file)
  })

  const uploadToServer = async (file) => {
    if (!file) return '';
    try {
      setUploading(true)
      // resize/compress before converting to base64 to keep payload small
      const data = await resizeImage(file, 1024, 0.8)
      // send base64 to server which will upload to Cloudinary
      const res = await axios.post(API_ENDPOINTS.upload.upload, { paymentImage: data })
      setUploading(false)
      return res.data.secure_url || res.data.url || ''
    } catch (err) {
      console.error('cloudinary upload error', err)
      setUploading(false)
      throw new Error('Image upload failed')
    }
  }

  const submit = async()=>{
    setErr('')
    if(!name.trim() || !email.trim()){ setErr('Name and email required'); return }
    try{
      let paymentImage = ''
      if(paymentFile){
        paymentImage = await uploadToServer(paymentFile)
      }
      await axios.post(API_ENDPOINTS.students.public, { name, email, phone, department, semester, paymentImage })
      setMsg('Thanks! Your submission was received.')
      setName(''); setEmail(''); setPhone(''); setDepartment(''); setSemester(''); setPaymentFile(null)
    }catch(e){
      console.error('public submit error', e)
      setErr(e.response?.data?.message || e.message || 'Error submitting')
    }
  }

  if(msg) return (
    <Container maxWidth="sm" sx={{ py:8 }}>
      <Paper sx={{ p:4, textAlign:'center' }}>
        <Typography variant="h5" sx={{ fontWeight:700, mb:2 }}>Thank you</Typography>
        <Typography>Your submission has been received. The admin will review it shortly.</Typography>
      </Paper>
    </Container>
  )

  return (
    <Container maxWidth="sm" sx={{ py:6 }}>
      <Paper sx={{ p:4 }}>
        <Typography variant="h5" sx={{ fontWeight:700, mb:2 }}>Submit Payment</Typography>
        {err && <Alert severity="error" sx={{ mb:2 }}>{err}</Alert>}
        <Grid container spacing={2}>
          <Grid item xs={12}><TextField fullWidth label="Full Name" value={name} onChange={e=>setName(e.target.value)} /></Grid>
          <Grid item xs={12}><TextField fullWidth label="Email" value={email} onChange={e=>setEmail(e.target.value)} /></Grid>
          <Grid item xs={12}><TextField fullWidth label="Phone" value={phone} onChange={e=>setPhone(e.target.value)} /></Grid>
          <Grid item xs={12}><TextField fullWidth label="Department" value={department} onChange={e=>setDepartment(e.target.value)} /></Grid>
          <Grid item xs={12}><TextField fullWidth label="Semester" value={semester} onChange={e=>setSemester(e.target.value)} /></Grid>
          <Grid item xs={12}>
              <Typography sx={{ fontSize:'0.9rem', mb:1 }}>Payment Screenshot</Typography>
              <input type="file" accept="image/*" onChange={e=>setPaymentFile(e.target.files[0])} disabled={uploading} />
              {paymentFile && <Typography sx={{ fontSize:'0.8rem', color:'#666', mt:1 }}>Selected: {paymentFile.name}</Typography>}
          </Grid>
            <Grid item xs={12}><Button fullWidth variant="contained" onClick={submit} disabled={uploading} sx={{ background:'#000' }}>{uploading ? 'Uploading...' : 'Submit'}</Button></Grid>
        </Grid>
        <Button variant="outlined" sx={{ mt:2, width:'100%' }} component={Link} to="/login">Admin Login</Button>
      </Paper>
    </Container>
  )
}
