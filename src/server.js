const express = require('express');
const app = express();
const port = 3006; 
const router = require('./router/router');
const usersRouter = require('./router/usersRouter')
const errorHandler = require('./middlewares/errorHandler')

app.use(express.json())

//1. penerapan routing app.METHOD(PATH, HANDLER)
app.use('/', router)

//2. penerapan routing app.use(PATH, ROUTER)
app.use('/user', usersRouter)

//3. penerapan middleware untuk menangani error
app.use(errorHandler)

app.listen(port, ()=>{
    console.log(`Server berjalan di http://localhost:${port}`)
})