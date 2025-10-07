import { useState } from "react"
import NetworkManager from "./peer/test"
import { createSession } from "./peer/FirebaseService"

export default function Starter() {
  const [id, setID] = useState(null)
  const [network] = useState(() => new NetworkManager())


  async function createRoom() {
    const roomID = await createSession()
    setID(roomID)

    await network.connect(roomID, true)
  }

  return (
    <>
      <div>Room: {id}</div>
      <button onClick={createRoom}>Create Room</button>
    </>
  )
}
