import React from 'react';  
import { StyledTextField } from './styles/CustomTextInput.styles'; 
import InputAdornment from '@mui/material/InputAdornment'; 

export default function CustomTextInput({ placeholder, value, onChange,icon, ...props }) {


    return ( 
        
           <StyledTextField  
               placeholder={placeholder || 'Search'}
               variant='outlined' 
               value={value} 
               onChange={onChange} 
              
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





