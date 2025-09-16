import { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import { doc, getDoc, collection, query, where, orderBy, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function MyProfile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileAndOrders = async () => {
      try {
        const user = auth.currentUser;
        if (!user) {
          navigate("/customer/login");
          return;
        }

        // Fetch profile details from customers collection
        const profileRef = doc(db, "customers", user.uid);
        const profileSnap = await getDoc(profileRef);
        if (profileSnap.exists()) {
          setProfile(profileSnap.data());
        } else {
          console.warn("Profile not found for user:", user.uid);
        }

        // Fetch this user's workorders
        const q = query(
          collection(db, "workorders"),
          where("userId", "==", user.uid),
          orderBy("createdAt", "desc")
        );
        const ordersSnap = await getDocs(q);
        const ordersList = ordersSnap.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setOrders(ordersList);

      } catch (error) {
        console.error("Error fetching profile or workorders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileAndOrders();
  }, [navigate]);

  if (loading) return <p>Loading your profile...</p>;

  return (
    <div className="container">
      <h1>My Profile</h1>

      {profile ? (
        <div className="profile-info">
          <p><strong>Name:</strong> {profile.name}</p>
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Phone:</strong> {profile.phone}</p>
          <p><strong>Address:</strong> {profile.address}</p>
        </div>
      ) : (
        <p>No profile information found.</p>
      )}

      <h2>My Work Orders</h2>
      {orders.length === 0 ? (
        <p>No workorders yet.</p>
      ) : (
        <ul>
          {orders.map(order => (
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

      <button onClick={() => navigate("/customer/dashboard")}>
        Back to Dashboard
      </button>
    </div>
  );
}

export default MyProfile;



