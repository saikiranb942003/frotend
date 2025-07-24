import React from 'react';
import { StyledTextField } from '../styles/SearchTextInput.styles';
import InputAdornment from '@mui/material/InputAdornment';

export default function SearchTextInput({  icon, ...props }) {


  return (

    <StyledTextField
      placeholder={'Search'}
      variant='outlined'
      InputProps={{
        startAdornment: icon && (
          <InputAdornment position="start">

            <img
              src={icon}
              alt="icon"
              style={{ width: 20, height: 20 }}

            />
          </InputAdornment>
        ),
      }}
      {...props}

    />

  )
};





