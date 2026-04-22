import { WebSocketServer } from 'ws'

function startWebSocketServer() {
  const wss = new WebSocketServer({ port: 8080 })

  wss.on('connection', (ws) => {
    ws.send('Connected to server')

    const intervalId = setInterval(() => {
        ws.send(`Server time: ${new Date().toISOString()}`)
    }, 5000)

    ws.on('message', (message) => {
        ws.send(`Echo: ${message}`)
    })

    ws.on('close', () => {
        clearInterval(intervalId)
    })
  })
}

export default startWebSocketServer