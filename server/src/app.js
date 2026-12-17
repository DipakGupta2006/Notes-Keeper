import express from 'express';
import cookieParser from 'cookie-parser';
import cors from "cors"

import authRoutes from "./routes/auth.routes.js"

app.use(
    cors(
        {
            origin: "http://localhost:5173/",
            credentials: true
        }
    )
)

const app = express()
app.use(express.json())
app.use(cookieParser())


app.use("/api/auth", authRoutes)





export default app