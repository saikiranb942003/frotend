import { Box, Button, styled } from "@mui/material";  
import {Typography} from "@mui/material";

export const Providers = styled(Box) ({
    
    width: '1300px', 
    height: 'auto',
}) 

export const SectionHeader = styled(Box)({
  height: '40px',
  width: 'auto',
  display: 'flex',
  alignItems: 'center',
  gap: '8px', 
  justifyContent: 'space-between'
});  


export const Heading = styled(Typography) ({
     color: '#FFFFFF', 
      width: '1000px',
     height: '30px',  
     fontFamily: 'Lexend', 
     fontWeight: '600', 
     fontSize: '20px',  
     
}) 

export const View = styled(Button) ({ 
    width: 'auto', 
    height: 'auto', 
    color: '#FFE71A', 
    font: 'saira', 
    fontWeight: '600', 
    fontStyle: 'SemiBold' 

})  

export const LC = styled(Box) ({
    display: 'flex',  
    gap: '8px',  
    vy: '2px',  
    my: '20px',  
    alignContent: 'center',  
    justifyContent: 'center', 

})  

export const Cards = styled(Box) ({
    height: '208px', 
    width: 'auto',  
    display: 'flex',  
    gap: "12px", 
}) 

export const ProviderBox = styled(Box) ({
     width: '162px', 
     height: '80px',
})






