import React,{useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Register = () => {
    const [firstname,setFirstname]=useState("")
    const [lastname,setLastname]=useState("")
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [confirmpassword,setConfirmpassword]=useState("")
    const [registernumber,setRegisternumber]=useState("")
    const [phone,setPhone]=useState("")
    const [address,setAddress]=useState("")
    const [Message,setMessage]=useState("")
    const api=process.env.REACT_APP_URL
    console.log(api)
    const navigate=useNavigate();

 const handleSubmit=(e)=>{
    e.preventDefault();
        const data={
            firstname,lastname,email,password,confirmpassword,registernumber,phone,address
        }
        console.log(data)
        axios.post(`${api}data/`,data)
        .then((Response)=>{
            setMessage(Response.data.Message)

        })
        .catch((Error)=>{
            setMessage(Error.Message)

        })
    }
const handleLogin=()=>{
    navigate('/log')
}
  return (
    <div>
        <center>
            <h1>Welcome to the Register Page</h1>
        <form onSubmit={handleSubmit}>
            <label htmlFor='firstname'>First Name:</label>
            <input type='Text'placeholder='Enter your First name'id='firstname'value={firstname} onChange={(e)=>setFirstname(e.target.value)}required/>
            <br></br>
            <label htmlFor='lastname'>Last Name:</label>
            <input type='Text'placeholder='Enter your last name'id='lastname'value={lastname} onChange={(e)=>setLastname(e.target.value)}required/>
            <br></br>
            <label htmlFor='email'>Email:</label>
            <input type='Text'placeholder='Enter your email'id='email'value={email} onChange={(e)=>setEmail(e.target.value)}required/>
            <br></br>
            <label htmlFor='password'>password:</label>
            <input type='Text'placeholder='Enter your password'id='password'value={password} onChange={(e)=>setPassword(e.target.value)}required/>
            <br></br>
            <label htmlFor='confirmpassword'>confirmpassword:</label>
            <input type='Text'placeholder='Enter your confirmpassword'id='confirmpassword'value={confirmpassword} onChange={(e)=>setConfirmpassword(e.target.value)}required/>
            <br></br>
            <label htmlFor='registernumber'>Registernumber:</label>
            <input type='Text'placeholder='Enter your registernumber'id='registernumber' value={registernumber} onChange={(e)=>setRegisternumber(e.target.value)}required/>
            <br></br>
            <label htmlFor='phone'>phone:</label>
            <input type='Text'placeholder='Enter your phone'id='phone' value={phone} onChange={(e)=>setPhone(e.target.value)}required/>
            <br></br>
            <label htmlFor='address'>address:</label>
            <input type='Text'placeholder='Enter your address'id='address'value={address} onChange={(e)=>setAddress(e.target.value)}required/>
            <br></br>
            <button>Register</button>
            {Message && <p>{Message}</p>}
        </form>
        <button onClick={handleLogin}>Login</button>
        </center>
        </div>
  )
}

export default Register