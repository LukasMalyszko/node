import express from 'express'
import startWebSocketServer from './websockets.js'

const app = express()

startWebSocketServer()

app.get('/api', (req, res) => {
  res.status(200).json({
    'message': 'Hello from Express!',
    'name': 'lukas'
  })
})

app.listen(3000)

