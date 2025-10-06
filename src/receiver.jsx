import { useState } from "react"
import NetworkManager from "./peer/test"



export default function Receiver() {
  const [input, setInput] = useState("")
  const [network] = useState(() => new NetworkManager())

  const handleChange = (e) => setInput(e.target.value)
  const handleSubmit = async (e) => {
    e.preventDefault()
    await network.connect(input, false)
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="text" value={input} onChange={handleChange} />
        <button type="submit" >Connect to Room</button>
      </form>
    </>
  )
}
