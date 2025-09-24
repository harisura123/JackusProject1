const express = require('express')
const cors = require('cors')
require('dotenv').config
const app = express()
app.use(express.json())
app.use(cors())
const colors = require('colors')
const Routes = require('./Routes/DataRoutes')
const {connection} = require('./db')

const port = process.env.PORT
app.use('/auth', Routes)

app.listen(port, async() => {
    try{
        await connection
        console.log(colors.bgMagenta('DB is connected successfully!'))
    }
    catch{
        console.log(colors.bgRed('Db Error'))
    }
    console.log(colors.bgBlue(`Backend is connected ${port}`))
})

