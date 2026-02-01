import express from "express"
const app = express()
import routes  from './routes/index.routes.js'
import connectdb from'./connection/db.connection.js'
import cors from 'cors'
import dotenv from "dotenv"
import cookieParser from "cookie-parser";

app.use(express.json())
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: "http://localhost:5173",
    credentials:true
}))
//connecting routes....
app.use('/',routes)
//connecting dotenv with backend...

dotenv.config()
const port = process.env.PORT || 4000
app.listen(port, () => {
    connectdb()
    console.log(`Server running on port http://localhost:${port}`);
})