const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
require('dotenv').config()
const app = express()


// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true 
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

const routes = require('./routes')
app.use('/api', routes)

app.get('/', (req, res) => {
const message = "server is running version 1.0"
  res.send(message)
})

module.exports = app