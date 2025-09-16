import { useNavigate } from "react-router-dom"
function CustomerDashboard() {
    const navigate= useNavigate()
    return (
    <div className="container">
      <h1>CUSTOMER DASHBOARD</h1>
      <p>Welcome to your dashboard.</p>
      <p>Please choose how to continue</p>
      <button onClick = {()=>navigate('/customer/dashboard/workorders')}>WORKORDERS</button>
      <button onClick = {()=>navigate('/customer/dashboard/myprofile')}>MY PROFILE</button>
      <button onClick = {()=>navigate('/customer/dashboard/viewtechnicians')}>TECHNICIAN PROFILE</button>
    </div>
  )
}

export default CustomerDashboard
