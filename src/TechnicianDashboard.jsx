import { useNavigate } from "react-router-dom"

function TechnicianDashboard (){
    const navigate = useNavigate()
    return (
        <div className="container">
            <div className="button-group">
                <h1>WELCOME TO TECHNICIAN DASHBOARD</h1>
                <p>Click how to get started</p>
                <button onClick = {()=>navigate ('/technician/dashboard/viewworkorders')}>WORKORDERS</button>
                <button onClick = {()=>navigate('/technician/dashboard/profile')}>PROFILE</button>
                <button onClick = {()=>navigate('/technician/dashboard/currentworkorders')}>ACCEPTED WORKORDERS</button>
            </div>
        </div>
        )
}

export default TechnicianDashboard