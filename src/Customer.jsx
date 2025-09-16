import { useNavigate } from "react-router-dom";

function CustomerPage (){
    const navigate = useNavigate()
    return (
        <div className="container">
            <h1>WELCOME CUSTOMER</h1>
            <p>Choose any of the below options to continue</p>
            <div className="button-group">
                <button onClick ={()=> navigate('/customer/signup')}>NEW USER? SIGN UP NOW!</button>
                <button onClick ={()=> navigate('/customer/login')}>EXISTING USER? LOGIN NOW!</button>
            </div>
        </div>
    )
}

export default CustomerPage