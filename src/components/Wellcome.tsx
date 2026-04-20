import { useEffect, useState } from "react"

interface WellcomeProps {
  name: string
}

function Wellcome({ name }: WellcomeProps) {
  const [nameState, setNameState] = useState(name)
  const [serverMessage, setServerMessage] = useState("Loading message from server...")

  useEffect(() => {
    fetch('/api')
      .then((res) => res.json())
      .then((data) => {
        setServerMessage(data.message)
        setNameState(data.name)
      })
  }, [])

  function handleChangeName() {
    setNameState(prev => prev === "John Doe" ? "Jane Smith" : "John Doe")
  }

  return (
    <>
      <h2>Welcome, {nameState}!</h2>
      <p>{serverMessage}</p>
      <button onClick={handleChangeName}>Change Name</button>
    </>
  )
}

export default Wellcome