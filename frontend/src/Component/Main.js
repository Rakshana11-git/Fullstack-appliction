import React from 'react'
import {BrowserRouter, Link, Route, Routes} from 'react-router-dom'
import Register from './Register'
import Login from './Login'
import Home from './Home'
const Main = () => {
  return (
    <div>
        <BrowserRouter>
        <Link to="/">Register</Link>
        <Link to="/">Login</Link>
        <Routes>
            <Route path='/' element={<Register/>}/>
            <Route path='/log' element={<Login/>}/>
            <Route path='/home' element={<Home/>}/>
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default Main