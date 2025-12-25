const express = require('express')
const app = express()

//declare server port
const port = 3000       //default   
//set content for homepage(test only)
//app.get('/', (req, res) => {
 //   res.send("COMP1842 - MEVN stack web app")
//})

//declare and config mongoose to connect to mongodb
const mongoose = require('mongoose')
const db = "mongodb+srv://khaivhgch220226:binbong123@greenwich-cluster.ua9b6.mongodb.net/vocab-builder"
mongoose.connect(db)
    .then(() => console.log('connect to db succeed'))
.catch((err) => console.error('connect to db failed' + err))

//declare "body-parser" library to take input's value
const bodyParser = require('body-parser')

app.use(bodyParser.urlencoded({ extend: true }))
app.use(bodyParser.json())

//declare "cors" library to share API with client(front-end)
const cors = require('cors')
//enable cors : IMPORTANT
app.use(cors())

//declare router
const vocabRouter = require('./routes/vocabRouter')
vocabRouter(app)
//run server:listen to port
app.listen(port, () => {
    console.log('Backend server is running at http://localhost:' + port)
})