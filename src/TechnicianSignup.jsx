import { useState } from "react"
import { auth, db } from "./firebase"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { doc, setDoc } from "firebase/firestore"
import { useNavigate } from "react-router-dom"

function TechnicianSignup() {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        serviceCenter: "",
        email: "",
        password: "",
        confirmPassword: ""
    })

    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setLoading(true)

        if (form.password !== form.confirmPassword) {
            setLoading(false)
            return setError("Passwords do not match. Please re-enter.")
        }

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, form.email, form.password)
            const user = userCredential.user

            await setDoc(doc(db, "technicians", user.uid), {
                name: form.name,
                phone: form.phone,
                serviceCenter: form.serviceCenter,
                email: form.email
            })

            setForm({
                name: "",
                phone: "",
                serviceCenter: "",
                email: "",
                password: "",
                confirmPassword: ""
            })

            console.log("✅ Technician account created successfully!")
            navigate("/technician/dashboard")
        } catch (err) {
            const friendlyErrors = {
                'auth/email-already-in-use': 'This email is already registered.',
                'auth/invalid-email': 'Please enter a valid email address.',
                'auth/weak-password': 'Password should be at least 6 characters.',
            }
            setError(friendlyErrors[err.code] || err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={{ padding: '2rem' }}>
            <h2>TECHNICIAN SIGNUP</h2>
            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Full Name" onChange={handleChange} value={form.name} required />
                <br /><br />
                <input name="phone" placeholder="Phone Number" onChange={handleChange} value={form.phone} required />
                <br /><br />
                <input name="serviceCenter" placeholder="Service Center Address" onChange={handleChange} value={form.serviceCenter} required />
                <br /><br />
                <input type="email" name="email" placeholder="Email (username)" onChange={handleChange} value={form.email} required />
                <br /><br />
                <input type="password" name="password" placeholder="Password" onChange={handleChange} value={form.password} required />
                <br /><br />
                <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} value={form.confirmPassword} required />
                <br /><br />

                {error && <p style={{ color: 'red' }}>{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? "Signing Up..." : "SIGN UP"}
                </button>
            </form>
        </div>
    )
}

export default TechnicianSignup
