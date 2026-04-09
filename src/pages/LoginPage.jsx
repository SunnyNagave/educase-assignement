import React, { useState } from 'react'
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import { useDispatch, useSelector } from 'react-redux';
import {login} from "../features/authSlice";
import "../css/LoginPage.css";

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    email:'',
    password:''
  })
  const [isSubmit, setIsSubmit] = useState(false);

  const error = useSelector((state) => state.auth.error);

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const isEmailValid = formData.email.includes('@');
  const isPasswordValid = formData.password.length >= 8;

  const isFormValid = isEmailValid && isPasswordValid;

  const HandleLogin = () => {
    setIsSubmit(true);

    if (!isFormValid) return;

    dispatch(login({
      username:formData.email, 
      password:formData.password
    }))
    
    navigate('/profile');
  
  }

  return (
    <div className='login-page'>
      <div className='login-heading'>
        Signin to your<br/>PopX account
      </div>
      <div className='login-subheading'>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </div>
      <TextField
          required
          className='custom-textfield'
          id="outlined-required"
          label="Email Address"
          value={formData.email}
          placeholder='Enter email address'
          fullWidth
          size='small'
          margin='dense'
          onChange={handleChange('email')}
          error={isSubmit && !isEmailValid}
          helperText={
            isSubmit && !isEmailValid ? 'Enter valid email' : ''
          }
        />
      <TextField
          required
          className='custom-textfield'
          id="outlined-required"
          label="Password"
          type='password'
          fullWidth
          size='small'
          margin='dense'
          value={formData.password}
          placeholder='Enter password'
          onChange={handleChange('password')}
          error={isSubmit && !isPasswordValid}
          helperText={
            isSubmit && !isPasswordValid
            ? 'Min 8 characters required'
            : ''
          }
        />
      <Button variant='contained' className='custom-button' onClick={HandleLogin}>Login</Button>
      {error && (
        <p className='error-component'>
          {error}
        </p>
      )}
    </div>
  )
}

export default LoginPage