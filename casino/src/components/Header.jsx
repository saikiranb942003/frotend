import { AppBar, Toolbar, Typography, Box, } from '@mui/material';
import logo from '../assets/Vector.svg';
import frame3 from '../assets/Frame3.svg';
import AmountTextInput from './common/components/AmountTextInput';
import Frame1 from '../assets/Frame1.svg';
import CustomButton from './common/components/CustomButton';

export default function Header() {


  return (
   
        <Box sx={{display:"flex", justifyContent:'space-between', alignItems:"center",width:"100%",height:"70px",borderBottom:"1px solid black",flexShrink:'inherit', background: ' #1F2330'}}>
          <Box sx={{  display: 'flex', alignItems: 'center',  width: '136px', height: '38px' }}>
            <img src={logo} alt="logo" style={{ width: 24, height: 24 }} />
            <Typography variant="h5" color="white" fontWeight="bold">
              jeetabet
            </Typography>
          </Box>

          <Box sx={{   display: 'flex', alignItems: 'center', gap: '14px'}}>
            <AmountTextInput />
            <CustomButton >Cashier</CustomButton>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: '14px'}}>
            <img src={Frame1} alt="logo" style={{ width: 176, height: 48 }} />
            <img src={frame3} alt="logo" style={{ width: 150, height: 48 }} />
          </Box>
        </Box>

    
  );
} 