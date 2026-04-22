import './App.css'
import WebSocketDemo from './components/WebSocketDemo'
import Wellcome from './components/Wellcome'

function App() {

  return (
    <>
      <h1>Welcome to React with TypeScript!</h1>
      <p>This is a simple React application using TypeScript.</p>
      <Wellcome name="John Doe" />
      <hr />
      <hr />
      <hr />
      <WebSocketDemo />
    </>
  )
}

export default App
