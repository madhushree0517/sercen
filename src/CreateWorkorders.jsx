import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { db, auth } from "./firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

function CreateWorkorder() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    vehicleType: "",
    vehicleNumber: "",
    address: "",
    longitude: "",
    latitude: "",
    description: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const user = auth.currentUser;
    if (!user) {
      alert("You must be logged in to submit a workorder");
      return;
    }

    try {
      await addDoc(collection(db, "workorders"), {
        ...form,
        userId: user.uid,
        createdAt: serverTimestamp()
      });
      navigate("/customer/dashboard/workorders");
    } catch (error) {
      console.error("Error adding workorder:", error);
      alert("Failed to submit workorder");
    }
  };

  return (
    <div className="container">
      <h1>START YOUR WORKORDER</h1>

      <input
        name="vehicleType"
        placeholder="Enter vehicle type"
        value={form.vehicleType}
        onChange={handleChange}
      />
      <input
        name="vehicleNumber"
        placeholder="Enter vehicle number"
        value={form.vehicleNumber}
        onChange={handleChange}
      />
      <input
        name="address"
        placeholder="Enter Address of breakdown"
        value={form.address}
        onChange={handleChange}
      />
      <input
        name="longitude"
        placeholder="Longitude"
        value={form.longitude}
        onChange={handleChange}
      />
      <input
        name="latitude"
        placeholder="Latitude"
        value={form.latitude}
        onChange={handleChange}
      />
      <input
        name="description"
        placeholder="Short description of issue"
        value={form.description}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>SUBMIT WORKORDER</button>
    </div>
  );
}

export default CreateWorkorder;
