import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { db, auth } from "./firebase";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";

function WorkOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const q = query(
        collection(db, "workorders"),
        where("userId", "==", user.uid),
        orderBy("createdAt", "desc")
      )

      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setOrders(data);
    };

    fetchOrders();
  }, [])

  return (
    <div className="container">
      <div>
        <button onClick={() => navigate('/customer/dashboard/workorders/createworkorders')}>
          + CREATE NEW WORKORDER
        </button>
      </div>
      <h1>ALL WORKORDERS</h1>
      {orders.length === 0 ? (
        <p>No workorders yet.</p>
      ) : (
        <ul>
          {orders.map((order) => (  
            <li key={order.id}>
              <p><strong>Vehicle Type:</strong> {order.vehicleType}</p>
              <p><strong>Vehicle Number:</strong> {order.vehicleNumber}</p>
              <p><strong>Description:</strong> {order.description}</p>
              <p><strong>Location:</strong> {order.address}</p>
              <hr />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default WorkOrders
