export function RoomCreator({ id, onCreate }) {
  return (
    <div>
      <div>Room Number: {id}</div>
      <button onClick={onCreate}>Create a room</button>
    </div>
  )
}
