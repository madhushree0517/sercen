import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "./firebase";
import { useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";

function CustomerLogin() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('')

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password)
            const user = userCredential.user

            // Check if Firestore profile exists
            const profileRef = doc(db, "customers", user.uid)
            const profileSnap = await getDoc(profileRef)

            if (!profileSnap.exists()) {
                console.log("⚠ No profile found, creating blank profile...")
                await setDoc(profileRef, {
                    name: "",
                    phone: "",
                    address: "",
                    email: user.email || ""
                })
            }

            navigate('/customer/dashboard')
        } catch (err) {
            setError("Invalid credentials, please check and try again!")
        }
    }

    return (
        <div className="container">
            <h1>CUSTOMER LOGIN</h1>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required /><br />
                <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required /><br />
                <button type="submit">LOGIN NOW</button>
            </form>
            {error && <p>{error}</p>}
        </div>
    )
}

export default CustomerLogin
