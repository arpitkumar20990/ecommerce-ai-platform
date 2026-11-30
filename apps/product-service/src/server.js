import app from './app.js'
import { PORT } from "./config/env.js"



app.listen(PORT, ()=>{
    console.log(`Product Service running on port ${PORT}`)
})