const express=require('express')
const app=express()
const port=4900
const userRoute=require('./routes/userRoute')



app.use('/api',userRoute)
app.listen(port,()=>
    console.log(`server is running at {port}`)
)