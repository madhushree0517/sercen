import { useEffect, useState } from "react"
import { auth, db } from "./firebase"
import { doc, getDoc, collection, query, where, getDocs } from "firebase/firestore"

function TechnicianProfile() {
  const [profile, setProfile] = useState(null)
  const [acceptedCount, setAcceptedCount] = useState(0)

  useEffect(() => {
    const fetchProfileData = async () => {
      const user = auth.currentUser
      if (!user) return

      // Fetch technician profile
      const docRef = doc(db, "technicians", user.uid)
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        setProfile(docSnap.data())
      }

      // Fetch number of accepted workorders
      const q = query(
        collection(db, "workorders"),
        where("status", "==", "accepted"),
        where("acceptedBy", "==", user.uid)
      )
      const snapshot = await getDocs(q)
      setAcceptedCount(snapshot.size)
    }

    fetchProfileData()
  }, [])

  if (!profile) {
    return <p>Loading profile...</p>
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Technician Profile</h1>
      <p><strong>Name:</strong> {profile.name}</p>
      <p><strong>Phone:</strong> {profile.phone}</p>
      <p><strong>Service Area:</strong> {profile.serviceArea}</p>
      <p><strong>Accepted Workorders:</strong> {acceptedCount}</p>
      <p><strong>Score:</strong> {profile.score || "No feedback yet"}</p>
    </div>
  )
}

export default TechnicianProfile
