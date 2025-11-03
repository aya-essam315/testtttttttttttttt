import  express from 'express'
import { bootsrtap } from './src/app.controller.js'
const app = express()
const port = process.env.PORT||3000
bootsrtap(app, express)
// app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))