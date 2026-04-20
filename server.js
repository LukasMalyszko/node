import express from 'express'
const app = express()

app.get('/api', (req, res) => {
  res.status(200).json({
    'message': 'Hello from Express!',
    'name': 'lukas'
  })
})

app.listen(3000)

