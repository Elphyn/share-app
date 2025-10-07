import { useCallback, useState, useRef } from "react"
import SimplePeer from "simple-peer"
import { FirebaseService } from "../peer/FirebaseService"


export function useWRTC() {
  const peerRef = useRef(null)
  const [roomID, setRoomID] = useState(null)
  const [status, setStatus] = useState("disconnected")

  const initiate = useCallback(async () => {
    const sessionID = await FirebaseService.createSession()
    const peer = new SimplePeer({ initiator: true, trickle: false })
    setRoomID(sessionID)
    peerRef.current = peer

    peer.on("signal", async (offer) => {
      await FirebaseService.setOffer(sessionID, offer)
    })

    peer.on("connect", () => {
      console.log("P2P connected")
      setStatus("connected")
    })


    console.log("waiting answer")
    const answer = await FirebaseService.waitAnswer(sessionID)
    console.log("got answer")

    peer.signal(answer)
  }, [])

  const answer = useCallback(async (sessionID) => {
    console.log("Trying to connect!")
    console.log(`Input: ${sessionID}`)
    const peer = new SimplePeer({ initiator: false, trickle: false })
    peerRef.current = peer

    peer.on("connect", () => {
      console.log("P2P connected")
      setStatus("connected")
    })

    peer.on("signal", async (answer) => {
      await FirebaseService.setAnswer(sessionID, answer)
    })

    const offer = await FirebaseService.getOffer(sessionID)
    console.log("Got offer!")

    peer.signal(offer)
  }, [])

  return { status, initiate, answer, peer: peerRef.current, roomID }
}
