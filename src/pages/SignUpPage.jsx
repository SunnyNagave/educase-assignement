import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { signup } from '../features/authSlice';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import "../css/SignUpPage.css";

const SignUpPage = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const error = useSelector((state) => state.auth.error);

  const[formData, setFormData] = useState({
    name:"Marry Doe",
    phone:"Marry Doe",
    username:"Marry@Doe",
    password:"MarryDoe",
    company:"Marry Doe",
    isAgency:true
  })
  const[isSubmit,setIsSubmit] = useState(false)

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const isEmailValid = formData.username.includes('@');
  const isPasswordValid = formData.password.length >= 8;

  const isFormValid = isEmailValid && isPasswordValid && formData.name && formData.phone;

  const HandleCreate = () => {
    setIsSubmit(true);

    if (!isFormValid) return;

    dispatch(
      signup({
        name: formData.name,
        phone: formData.phone, 
        username: formData.username, 
        password: formData.password, 
        company: formData.company, 
        isAgency: formData.isAgency
      })
    )
    if (!error) {
      navigate('/login');
    }

  }

  return (
    <div className='signup-page'>
      <div className='signup-heading'>Create your<br/>PopX account</div>

      <TextField
        required
        className='custom-textfield'
        id="outlined-required"
        label="Full Name"
        defaultValue={formData.name}
        fullWidth
        size='small'
        margin='dense'
        onChange={handleChange('name')}
        error={isSubmit && !formData.name}
        helperText={
          isSubmit && !formData.name ? 'Enter name' : ''
        }
      />
      <TextField
        required
        className='custom-textfield'
        id="outlined-required"
        label="Phone number"
        defaultValue={formData.phone}
        fullWidth
        size='small'
        margin='dense'
        onChange={handleChange('phone')}
        error={isSubmit && !formData.phone}
        helperText={
          isSubmit && !formData.phone ? 'Enter phone number' : ''
        }
      />
      <TextField
        required
        className='custom-textfield'
        id="outlined-required"
        label="Email Address"
        defaultValue={formData.username}
        fullWidth
        size='small'
        margin='dense'
        onChange={handleChange('username')}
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
        defaultValue={formData.password}
        fullWidth
        size='small'
        margin='dense'
        onChange={handleChange('password')}
        error={isSubmit && !isPasswordValid}
        helperText={
          isSubmit && !isPasswordValid ? 'Min 8 characters required' : ''
        }
      />
      <TextField
        className='custom-textfield'
        id="outlined-required"
        label="Company"
        defaultValue={formData.company}
        fullWidth
        size='small'
        margin='dense'
        onChange={handleChange('company')}
      />
      <FormControl>
        <FormLabel className='custom-form-label' id="row-radio-buttons-group-label" required>Are you an Agency?</FormLabel>
          <RadioGroup
            row
            className='custom-radio'
            aria-labelledby="row-radio-buttons-group-label"
            name="row-radio-buttons-group"
            value={formData.isAgency?"yes":"no"}
            onChange={handleChange}
          >
            <FormControlLabel 
              value="yes" 
              control={<Radio />} 
              label="Yes" />
            <FormControlLabel 
              value="no" 
              control={<Radio />} 
              label="No" />
          </RadioGroup>
        </FormControl>
      <Button 
        variant='contained'   
        className='custom-button btn-signup' 
        onClick={HandleCreate}>
          Create Account
      </Button>
      {error && (
        <p className='error-component'>
          {error}
        </p>
      )}
    </div>
  )
}

export default SignUpPage