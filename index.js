import express from 'express'
import cors from 'cors'
import { userController, registerController } from './controllers/controlador.js';

const app = express();

const port = 3000

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.send("Hola mundo")
})

app.post('/otro', userController)
app.post('/register', registerController)

app.listen(port, () => {
    console.log(`Se encuentra en la url: http://localhost:${port}`)
})


