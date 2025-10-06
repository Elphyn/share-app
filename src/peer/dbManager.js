import { db } from "../firebase";
import { set, ref, runTransaction, onValue, get } from "firebase/database";


export async function createSession() {
  const idRef = ref(db, "nextSession")

  const res = await runTransaction(idRef, (current) => {
    return current + 1
  })
  if (!res.committed) {
    throw new Error("Failed to create a session")
  }
  const id = res.snapshot.val()
  return id - 1
}

export async function setOffer(sessionID, offer) {
  const offerRef = ref(db, `sessions/${sessionID}/offer`)

  try {
    await set(offerRef, offer)
    return true
  } catch (err) {
    console.log("Write wasn't successfull(offer): ", err)
    return false
  }
}

export async function getOffer(sessionID) {
  const offerRef = ref(db, `sessions/${sessionID}/offer`)

  const snapshot = await get(offerRef)

  if (!snapshot.exists()) {
    throw new Error("Failed to get offer")
  }

  return snapshot.val()
}

export async function setAnswer(sessionID, answer) {
  const answerRef = ref(db, `sessions/${sessionID}/answer`)

  try {
    await set(answerRef, answer)
    return true
  } catch (err) {
    console.log("Write wasn't successfull(answer): ", err)
    return false
  }
}

export function waitAnswer(sessionID) {
  return new Promise((resolve) => {
    const answerRef = ref(db, `sessions/${sessionID}/answer`)
    const unsubscribe = onValue(answerRef, (snapshot) => {
      if (snapshot.exists()) {
        unsubscribe()
        resolve(snapshot.val())
      }
    })
  })
}

