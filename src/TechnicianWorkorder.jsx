import { useEffect, useState } from "react"
import { db } from "./firebase"
import { collection, query, getDocs, orderBy, doc, getDoc, updateDoc } from "firebase/firestore"

function TechnicianWorkOrder() {
  const [orders, setOrders] = useState([])
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const q = query(collection(db, "workorders"), orderBy("createdAt", "desc"))
        const snapshot = await getDocs(q)

        const ordersWithCustomer = await Promise.all(
          snapshot.docs.map(async (orderDoc) => {
            const orderData = orderDoc.data()
            const customerRef = doc(db, "customers", orderData.userId)
            const customerSnap = await getDoc(customerRef)
            const customerData = customerSnap.exists() ? customerSnap.data() : {}
            return { id: orderDoc.id, ...orderData, customer: customerData }
          })
        )

        setOrders(ordersWithCustomer)
      } catch (err) {
        console.error("Error fetching workorders:", err)
      } finally {
        setLoading(false)
      }
    };

    fetchOrders()
  }, [])

  const handleAccept = async (orderId) => {
    const eta=prompt("Enter Estimated Time of Arrival to location:")
    if (!eta) {
        alert("ETA is required to accept the workorder.")
        return
    }

    await updateDoc(doc(db, "workorders", orderId), { status: "accepted",eta, acceptedBy: "tech123" })
    
    alert("✅ Workorder Accepted")
    setSelectedOrder(null)
    window.location.href = "/technician/dashboard/currentworkorders"
  }

  const handleReject = async (orderId) => {
    await updateDoc(doc(db, "workorders", orderId), { status: "rejected" })
    alert("❌ Workorder Rejected")
    setSelectedOrder(null)
  };

  if (loading) return <p>Loading workorders...</p>

  return (
    <div className="container">
      <h1>Work Orders</h1>

      {!selectedOrder ? (
        <ul>
          {orders.map((order) => (
            <li key={order.id}>
              <p><strong>Customer:</strong> {order.customer.name} ({order.customer.phone})</p>
              <p><strong>Issue:</strong> {order.description}</p>
              <button onClick={() => setSelectedOrder(order)}>See More</button>
              <hr />
            </li>
          ))}
        </ul>
      ) : (
        <div className="container">
          <h2>Detailed Work Order</h2>
          <p><strong>Customer Name:</strong> {selectedOrder.customer.name}</p>
          <p><strong>Phone:</strong> {selectedOrder.customer.phone}</p>
          <p><strong>Email:</strong> {selectedOrder.customer.email}</p>
          <p><strong>Address:</strong> {selectedOrder.address}</p>
          <p><strong>Vehicle Type:</strong> {selectedOrder.vehicleType}</p>
          <p><strong>Vehicle Number:</strong> {selectedOrder.vehicleNumber}</p>
          <p><strong>Description:</strong> {selectedOrder.description}</p>
          <p><strong>Location (Lat, Long):</strong> {selectedOrder.latitude}, {selectedOrder.longitude}</p>
          <br />
          <div>
            <button onClick={() => handleAccept(selectedOrder.id)}>Accept</button>
            <button onClick={() => handleReject(selectedOrder.id)}>Reject</button>
            <button onClick={() => setSelectedOrder(null)}>⬅ Back</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default TechnicianWorkOrder
