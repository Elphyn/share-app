import { db } from "../firebase";
import { set, ref, runTransaction, onValue, get } from "firebase/database";
import { pollUntil } from "../utils/pollUntil";


export const FirebaseService = {

  async createSession() {
    const idRef = ref(db, "nextSession")

    const res = await runTransaction(idRef, (current) => {
      return current + 1
    })
    if (!res.committed) {
      throw new Error("Failed to create a session")
    }
    const id = res.snapshot.val()
    return id - 1
  },

  async setOffer(sessionID, offer) {
    const offerRef = ref(db, `sessions/${sessionID}/offer`)

    try {
      await set(offerRef, offer)
      return true
    } catch (err) {
      console.log("Write wasn't successfull(offer): ", err)
      return false
    }
  },

  async getOffer(sessionID) {
    return pollUntil(async () => {
      const offerRef = ref(db, `sessions/${sessionID}/offer`)

      const snapshot = await get(offerRef)

      return snapshot.exists() ? snapshot.val() : null
    })
  },

  async setAnswer(sessionID, answer) {
    const answerRef = ref(db, `sessions/${sessionID}/answer`)

    try {
      await set(answerRef, answer)
      return true
    } catch (err) {
      console.log("Write wasn't successfull(answer): ", err)
      return false
    }
  },

  waitAnswer(sessionID) {
    return new Promise((resolve) => {
      const answerRef = ref(db, `sessions/${sessionID}/answer`)
      const unsubscribe = onValue(answerRef, (snapshot) => {
        if (snapshot.exists()) {
          unsubscribe()
          resolve(snapshot.val())
        }
      })
    })
  },
}
