import { useNavigate } from "react-router-dom";

function AdminDashboard(){
    const navigate = useNavigate()

    return (
        <div className="container">
            <h1>Check User and Technician Profiles below!</h1>
            <button onClick={()=>navigate('/admin/customerpage')}>CUSTOMER</button>
            <button onClick={()=>navigate('/admin/technicianpage')}>TECHNICIAN</button>
        </div>

    )
}

export default AdminDashboard