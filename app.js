const express = require('express')
const path = require('path')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const userModel = require('./models/user')
const cookieParser = require('cookie-parser')
const upload = require('./config/multerconfig')
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join((__dirname), 'public')))
app.set('view engine', 'ejs') 
app.use(cookieParser())

app.get("/", (req, res) => {
    res.render("index")
})

app.listen(3000)