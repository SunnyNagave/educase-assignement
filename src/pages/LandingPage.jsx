import React from 'react'
import "../css/LandingPage.css"
import { useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button';

const LandingPage = () => {
  const navigate = useNavigate();

  const HandleSignUp = () =>{
    navigate("/signup")
  }

  const HandleLogin = () =>{
    navigate("/login")
  }

  return (
    <div className='landing-page-content'>
        <div className='landing-page-heading'>
            Welcome to PopX
        </div>
        <div className='landing-page-subheading'>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </div>
        <Button className="btn signup-btn" variant='contained' onClick={HandleSignUp}>Create Account</Button>
        <Button className="btn login-btn" variant='contained' onClick={HandleLogin}>Already Registered? Login</Button>
    </div>
  )
}

export default LandingPage