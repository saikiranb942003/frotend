import { TextField } from '@mui/material';

export default function CustomTextInput() {
  return (
    <TextField
      placeholder="$0.00"
      variant="outlined" 
      color='#FFFFFF'
      size="small"
      sx={{
        width: '160px',
        height: '38px',
        opacity: 1, 
        '& .MuiOutlinedInput-root': {
          backgroundColor: '#333744',
          borderRadius: '4px',
          paddingTop: '8px',   
          paddingBottom: '8px',  
          paddingLeft: '12px',
          paddingRight: '12px',
          gap: '8px',
          height: '38px',
          color: '#FFFFFF'

          },
        }}
      
    />
  );
}
