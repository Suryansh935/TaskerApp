import React from 'react'
import Logo from './Assets/Logo.png'
import './CSS/Login.css'

const Login = () => {
  return (
    <div className='Login_container'>
        
  
     <div className='Left_side'>
    <img src={Logo} alt="logo_picture"></img>
     </div>
     <div className='Right_side'>
        <div className='form-Wrapper'>
        <h1>Welcome to Tasker</h1>
            <p className="subtitle">
          Please, insert your information to access your tasks.
        </p>
          <form>
          <label>Email</label>
          <input type="email" placeholder="user@gmail.com" />

          <label>Password</label>
          <input type="password" placeholder="Insert your password" />

          <div className="remember">
            <input type="checkbox" id="rememeber"/>
            <span>Remember me</span>
          </div>

          <button type="submit">Sign In</button>
        </form>
          <p className="signup">
          Don’t have an account? <span>Sign Up</span>
        </p>
     </div>
     </div>
    </div>
  )
}

export default Login
