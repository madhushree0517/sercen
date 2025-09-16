import { useEffect, useState } from "react"
import { db } from "./firebase"
import { doc, getDoc, collection, query, where, getDocs } from "firebase/firestore"
import { useParams } from "react-router-dom"

function AdminTechnicianDetails() {
  const { techId } = useParams() // get technician id from URL
  const [profile, setProfile] = useState(null)
  const [acceptedCount, setAcceptedCount] = useState(0)

  useEffect(() => {
    const fetchProfile = async () => {
      if (!techId) return

      // Fetch profile data
      const docRef = doc(db, "technicians", techId)
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        setProfile(docSnap.data())
      }

      // Fetch accepted workorders count
      const q = query(
        collection(db, "workorders"),
        where("status", "==", "accepted"),
        where("acceptedBy", "==", techId)
      )
      const snapshot = await getDocs(q)
      setAcceptedCount(snapshot.size)
    }

    fetchProfile()
  }, [techId])

  if (!profile) return <p>Loading profile...</p>

  return (
    <div className="container">
      <h1>{profile.name}'s Profile</h1>
      <p><strong>Phone:</strong> {profile.phone}</p>
      <p><strong>Service Area:</strong> {profile.serviceArea}</p>
      <p><strong>Accepted Workorders:</strong> {acceptedCount}</p>
      <p><strong>Score:</strong> {profile.score || "No feedback yet"}</p>
    </div>
  )
}

export default AdminTechnicianDetails
