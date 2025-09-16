import { useNavigate } from "react-router-dom";

function Technician (){
    const navigate = useNavigate()
    return (
        <div className="container">
            <h1>WELCOME TECHNICIAN</h1>
            <p>Choose how to start</p>
            <div>
            <button onClick ={()=>navigate('/technician/signup')}>SIGNUP NOW</button>
            <button onClick ={()=>navigate('/technician/login')}>LOGIN NOW</button>
            </div>
        </div>
    )
}

export default Technician 