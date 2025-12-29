import express from 'express'
import cors from 'cors'

import userRoutes from './routes/user.routes.js'
import projectRoutes from './routes/project.routes.js'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/users', userRoutes)
app.use('/projects', projectRoutes)

export default app
