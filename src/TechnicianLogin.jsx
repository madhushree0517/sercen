import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";
import { useState } from "react";

function TechnicianLogin (){
    const [email,setEmail]=useState('')
    const [password,setPassword] = useState('')
    const [error,setError]= useState('')
    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('')

        try{
            await signInWithEmailAndPassword(auth, email, password)
            navigate('/technician/dashboard')
        } catch {
            setError ("Invalid credentials, please check and try again!")
        }

    }
    return (
        <div className="container">
            <h1>TECHNICIAN LOGIN</h1>
            <form onSubmit = {handleLogin}>
                <input type = "email" placeholder = "Email" onChange={(e) => setEmail(e.target.value)} required /><br />
                <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required /><br />
                <button type ="submit">LOGIN NOW</button>
            </form>
            {error && <p>{error}</p>}
        </div>
    )
}

export default TechnicianLogin