import { useNavigate } from "react-router-dom"
import { auth, db } from "./firebase"
import { collection, query, where, onSnapshot } from "firebase/firestore"
import { useEffect, useState } from "react"

function TechnicianCurrentWorkOrder(){ 
  const [orders, setOrders] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    if (!auth.currentUser) return // wait until logged in

    const q = query(
      collection(db, "workorders"),
      where("status", "==", "accepted"),
      where("acceptedBy", "==", auth.currentUser.uid)
    )

    // 🔥 live listener
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setOrders(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })))
    })

    // cleanup listener on unmount
    return () => unsubscribe()
  }, [])

  return (
    <div>
      <h1>CURRENT ACCEPTED WORKORDERS</h1>
      {orders.length === 0 ? ( 
        <p>No accepted workorders.</p>
      ) : (
        <ul> 
          {orders.map((order) => (
            <li key={order.id}>
              <p><strong>{order.customerName}</strong> - ETA: {order.eta}</p>
              <button onClick={() => navigate(`/technician/report/${order.id}`)}>
                OPEN REPORT
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
} 

export default TechnicianCurrentWorkOrder

