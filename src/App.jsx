import './App.css'
import { RoomCreator } from './components/RoomCreator'
import { RoomJoiner } from './components/RoomJoiner'
import { useWRTC } from './hooks/useWRTC'

function App() {
  const { roomID, initiate, answer, status } = useWRTC()

  return (
    <>
      <RoomCreator id={roomID} onCreate={initiate} />
      <RoomJoiner join={answer} />
      <div>Status: {status}</div>
    </>

  )
}

export default App
