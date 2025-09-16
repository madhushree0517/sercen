import { useEffect, useState } from "react"
import { db } from "./firebase"
import { collection, getDocs, query, where } from "firebase/firestore"
import { useNavigate } from "react-router-dom"

function AdminTechnician() {
  const [technicians, setTechnicians] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const fetchTechnicians = async () => {
      try {
        const techSnapshot = await getDocs(collection(db, "technicians"))
        const techs = []

        for (const techDoc of techSnapshot.docs) {
          const techData = techDoc.data()

          // Count accepted workorders for each technician
          const workordersQuery = query(
            collection(db, "workorders"),
            where("acceptedBy", "==", techDoc.id),
            where("status", "==", "accepted")
          )

          const workordersSnapshot = await getDocs(workordersQuery)

          techs.push({
            id: techDoc.id,
            name: techData.name,
            area: techData.serviceArea,
            acceptedCount: workordersSnapshot.size,
          })
        }

        setTechnicians(techs)
      } catch (err) {
        console.error("Error fetching technicians:", err)
      }
    }

    fetchTechnicians()
  }, [])

  return (
    <div className="container">
      <h1>Technicians</h1>
      {technicians.length === 0 ? (
        <p>No technicians found.</p>
      ) : (
        <ul>
          {technicians.map((tech) => (
            <li key={tech.id}>
              <strong>{tech.name}</strong> - {tech.area} <br />
              Workorders Accepted: {tech.acceptedCount}
              <br />
              <button onClick={() => navigate(`admin/technicianpage/${tech.id}`)}>View Profile</button>
              <hr />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default AdminTechnician
