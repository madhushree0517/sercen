import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import WelcomePage from './Welcomepage.jsx'
import CustomerPage from './Customer.jsx'
import CustomerSignup from './Customersignup.jsx'
import CustomerLogin from './Customerlogin.jsx'
import CustomerDashboard from './CustomerDashboard.jsx'
import WorkOrders from './CustomerWorkorder.jsx'
import CreateWorkorder from './CreateWorkorders.jsx'
import Technician from './Technician.jsx'
import './index.css'
import TechnicianSignup from './TechnicianSignup.jsx'
import TechnicianDashboard from './TechnicianDashboard.jsx'
import TechnicianWorkorder from './TechnicianWorkorder.jsx'
import TechnicianProfile from './TechnicianProfile.jsx'
import CustomerProfile from './CustomerProfile.jsx'
import TechnicianLogin from './TechnicianLogin.jsx'
import TechnicianCurrentWorkOrder from './TechnicianCurrentWorkorder.jsx'
import AdminLogin from './Administrativelogin.jsx'
import AdminDashboard from './AdminDashboard.jsx'
import AdminCustomer from './AdminCustomer.jsx'
import AdminTechnician from './AdminTechnician.jsx'
import AdminCustomerDetails from './AdminCustomerDetails.jsx'
import AdminTechnicianDetails from './AdminTechnicianDetails.jsx'

function App() {

  return (
    <Router>
      <Routes>
        <Route path ="/" element={<WelcomePage/>}/>
        <Route path ="/customer" element={<CustomerPage/>}/>
        <Route path="/customer/signup" element={<CustomerSignup/>}/>
        <Route path="/customer/login" element={<CustomerLogin/>}/>
        <Route path="/customer/dashboard" element={<CustomerDashboard/>}/>
        <Route path="/customer/dashboard/workorders" element={<WorkOrders/>}/>
        <Route path="/customer/dashboard/workorders/createworkorders" element={<CreateWorkorder/>}/>
        <Route path="/customer/dashboard/myprofile" element={<CustomerProfile/>}/>
        <Route path="/technician" element={<Technician/>}/>
        <Route path="/technician/signup" element={<TechnicianSignup/>}/>
        <Route path="/technician/login" element={<TechnicianLogin/>}/>
        <Route path="/technician/dashboard" element={<TechnicianDashboard/>}/>
        <Route path="/technician/dashboard/viewworkorders" element={<TechnicianWorkorder/>}/>
        <Route path="/technician/dashboard/profile" element={<TechnicianProfile/>}/>
        <Route path="/technician/dashboard/currentworkorders" element={<TechnicianCurrentWorkOrder/>}/>
        <Route path="/adminlogin/" element={<AdminLogin/>}/>
        <Route path="/admindashboard" element={<AdminDashboard/>}/>
        <Route path="/admin/customerpage" element={<AdminCustomer/>}/>
        <Route path="/admin/technicianpage" element={<AdminTechnician/>}/>
        <Route path="/admin/customer/:id" element={<AdminCustomerDetails/>}/>
        <Route path="/admin/technicianpage/:id" element={<AdminTechnicianDetails/>}/>
        </Routes>
    </Router>
  )
}

export default App
