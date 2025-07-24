import { Button } from '@mui/material';

export default function CustomButton({ children = "Click Me" }) {
  return (
    <Button
      sx={{
        width: 'auto',
        height: '36px',
        paddingTop: '8px',   
        paddingBottom: '8px', 
        paddingLeft: '24px' ,  
        paddingRight: '24px',
        opacity: 1,   // mark this
        borderRadius: '4px', 
        color: 'black', 
        textTransform: 'none',

        backgroundColor: '#FDB614',
        
      }}
    >
      {children}
    </Button>
  );
}
