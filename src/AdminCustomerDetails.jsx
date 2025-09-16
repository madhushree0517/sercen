import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc, deleteDoc } from "firebase/firestore";
import { db } from "./firebase";

export default function AdminCustomerDetails() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const customerRef = doc(db, "customers", id);
        const snap = await getDoc(customerRef);
        if (snap.exists()) {
          setCustomer(snap.data());
        } else {
          console.error("Customer not found");
        }
      } catch (error) {
        console.error("Error fetching customer details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomer();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      try {
        await deleteDoc(doc(db, "customers", id));
        alert("Customer deleted successfully!");
        navigate("/admin/customerpage");
      } catch (error) {
        console.error("Error deleting customer:", error);
      }
    }
  };

  if (loading) return <p>Loading customer details...</p>;

  if (!customer) return <p>Customer not found.</p>;

  return (
    <div className="container">
      <h1>Customer Details</h1>
      <p><strong>Name:</strong> {customer.name}</p>
      <p><strong>Email:</strong> {customer.email}</p>
      <p><strong>Phone:</strong> {customer.phone}</p>
      <p><strong>Address:</strong> {customer.address}</p>
      <p><strong>Created At:</strong> {customer.createdAt?.seconds 
      ? new Date(customer.createdAt.seconds * 1000).toLocaleString() 
      : "N/A"}
      </p>
      <button onClick={handleDelete} style={{ background: "red", color: "white" }}>
        Delete Account
      </button>
      <button onClick={() => navigate("/admin/customerpage")}>Back</button>
    </div>
  );
}
