import { useState } from 'react'
import { auth, db } from './firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'

function CustomerSignup() {
    const [form, setForm] = useState({
        name: '',
        phone: '',
        address: '',
        email: '',
        password: '',
        confirmPassword: ''
    })

    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        if (form.password !== form.confirmPassword) {
            setLoading(false)
            return setError("Passwords do not match. Please retype to confirm.")
        }

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, form.email, form.password)
            const user = userCredential.user

            await setDoc(doc(db, "customers", user.uid), {
                uid: user.uid,
                name: form.name,
                phone: form.phone,
                address: form.address,
                email: form.email,
                createdAt: new Date()
            })

            setForm({
                name: '',
                phone: '',
                address: '',
                email: '',
                password: '',
                confirmPassword: ''
            })

            console.log("✅ User created and data saved")
            navigate('/customer/dashboard')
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
        <div className="container">
            <h2>NEW CUSTOMER SIGNUP</h2>
            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Enter your full name" onChange={handleChange} value={form.name} required />
                <br /><br />
                <input name="phone" placeholder="Enter your phone number" onChange={handleChange} value={form.phone} required />
                <br /><br />
                <input name="address" placeholder="Enter your address" onChange={handleChange} value={form.address} required />
                <br /><br />
                <input type="email" name="email" placeholder="Email (username)" onChange={handleChange} value={form.email} required />
                <br /><br />
                <input type="password" name="password" placeholder="Enter your password" onChange={handleChange} value={form.password} required />
                <br /><br />
                <input type="password" name="confirmPassword" placeholder="Re-enter your password to confirm" onChange={handleChange} value={form.confirmPassword} required />
                <br /><br />
                
                {error && <p style={{ color: 'red' }}>{error}</p>}
                
                <button type="submit" disabled={loading}>
                    {loading ? 'Signing Up...' : 'SIGN UP NOW'}
                </button>
            </form>
        </div>
    )
}

export default CustomerSignup

