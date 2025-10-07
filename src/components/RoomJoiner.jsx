import { useState } from "react"

export function RoomJoiner({ join }) {

  const [roomID, setRoomID] = useState(0)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!roomID) return
    await join(roomID)
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="number" value={roomID} onChange={(e) => setRoomID(e.target.value)} />
        <button type="submit">Join Room</button>
      </form>
    </div>
  )
}
