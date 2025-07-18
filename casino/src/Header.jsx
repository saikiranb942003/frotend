import { AppBar, Toolbar, Typography, Box, } from '@mui/material';
import logo from './assets/Vector.svg';  
import frame3 from './assets/Frame3.svg';  
import CustomTextInput from './components/CustomTextInput'; 
import Frame1 from './assets/Frame1.svg';  
import CustomButton from './components/common/CustomButton';

export default function Header() { 
 

  return (
    <AppBar position="static" sx ={{ width: '100vw', height: '80px',background: '#1F2330', opacity: 1, borderBottom: '1px solid #474B58', }}>
      
      <Toolbar sx={{ minHeight: '80px', paddingLeft: '32px', paddingRight: '32px', gap: '24px',}} >
        
       <Box sx={{ flexGrow:1, display: 'flex', alignItems: 'center', gap: '4px', width: '136px', height: '38px'}}>
          <img src={logo} alt="logo" style={{ width: 24, height: 24 }} />
          <Typography variant="h5" color="white" fontWeight="bold">
            jeetabet
          </Typography>
        </Box> 

        <Box sx={{ position: 'absolute',left: '50%',transform: 'translateX(-50%)',display: 'flex', alignItems: 'center',gap: '16px',}}>
        <CustomTextInput />
        <CustomButton >Cashier</CustomButton>  
      </Box> 
      
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '24px' }}>         
           <img src={Frame1} alt="logo" style={{ width: 176, height: 48 }} />
          <img src={frame3} alt="logo" style={{ width: 150, height: 48 }} />
        </Box>

      </Toolbar>
    </AppBar>
  );
} 