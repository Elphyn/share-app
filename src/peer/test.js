import SimplePeer from "simple-peer";
import { getOffer, setOffer, waitAnswer, setAnswer } from "./dbManager";

export default class NetworkManager {
  constructor() {
    this.peer = null
  }

  setupEvents() {
    this.peer.on("connect", () => {
      console.log("P2P is connected!")
    })
  }

  async connect(sessionID, initiator) {
    if (initiator) {
      await this.createOffer(sessionID)
    } else {
      this.answerOffer(sessionID)
    }
  }

  async createOffer(sessionID) {
    this.peer = new SimplePeer({ initiator: true, trickle: false })

    this.setupEvents()

    this.peer.once("signal", async (offer) => {
      console.log(`offer: ${JSON.stringify(offer)}`)
      const ok = await setOffer(sessionID, JSON.stringify(offer))
      if (!ok) {
        throw new Error("Failed to set offer")
      }
    })

    const answer = await waitAnswer(sessionID)
    this.peer.signal(answer)
  }

  async answerOffer(sessionID) {
    const offer = await getOffer(sessionID)

    this.peer = new SimplePeer({ initiator: false, trickle: false })
    this.setupEvents()
    this.peer.signal(JSON.parse(offer))

    this.peer.once("signal", async (answer) => {
      const ok = await setAnswer(sessionID, JSON.stringify(answer))
      if (!ok) {
        throw new Error("Failed to set answer")
      }
    })
  }
}
