import React,{useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [Message,setMessage]=useState("")
    const navigate=useNavigate();
    const api=process.env.REACT_APP_URL
    console.log(api)
 const handleSubmit=(e)=>{
    e.preventDefault();
        const data={
         email,password
        }
        console.log(data)
        axios.post(`${api}login/`,data)
        .then((Response)=>{
            const msg=Response.data.Message
            if(msg==="Login Sucessfully"){
                navigate('/home',{state:{email}})
            }else{
        setMessage(Response.data.Message)
            }
        })
        .catch((Error)=>{
            setMessage(Error.Message)

        })
    }
  return (
    <div>
        <center>
            <h1>Welcome to the login page</h1>
        </center>
        <center>
        <form onSubmit={handleSubmit}>
            <label htmlFor='email'>Email:</label>
            <input type='Text'placeholder='Enter your email'id='email'value={email} onChange={(e)=>setEmail(e.target.value)}required/>
            <br></br>
            <label htmlFor='password'>password:</label>
            <input type='Text'placeholder='Enter your password'id='password'value={password} onChange={(e)=>setPassword(e.target.value)}required/>
            <br></br>
            <centre><button >login</button></centre>
             {Message && <p>{Message}</p>}
        
        </form>
        </center>
    </div>
  )
}

export default Login