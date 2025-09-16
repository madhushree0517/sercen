import { useNavigate } from "react-router-dom";

function WelcomePage (){
    const navigate = useNavigate()  
    return (
        <div className="container">
            <h1>WELCOME TO SERCEN</h1>
            <p>Choose your role to continue our services</p>
            <div className="role-buttons">
                <button onClick={() => navigate('/customer')}>CUSTOMER</button>
                <button onClick={() => navigate('/technician')}>TECHNICIAN</button>
                <button onClick={() => navigate('/adminlogin')}>ADMINISTRATOR</button>
            </div>
        </div>
    )
}

export default WelcomePage
 