import { Box, styled } from "@mui/material"

export const HomeContainer = styled(Box)({
//    margin:"20px 60px",

     margin: '20px auto', 
     padding: '0 16px', 
     maxWidth: '100%', 
     flexGrow: 1,  
     overflowX: 'hidden', 
     overflowY: 'hidden',    
      height: 'calc(100vh - 70px)',
    overflowY: "auto",
    scrollbarWidth: 'none',        
    msOverflowStyle: 'none',     
    '&::-webkit-scrollbar': {     
        display: 'none',
    }, 

}) 

export const MainContainer = styled(Box) ({ 
    overflowY: "hidden",
    scrollbarWidth: 'none',        
    msOverflowStyle: 'none',     
    '&::-webkit-scrollbar': {     
        display: 'none',
    }, 
})  


export const MiddleBox = styled(Box) ({
    display: 'flex', 

}) 

export const SideBarBox = styled(Box) ({
    display: 'flex', 

}) 

export const FooterBox = styled(Box) ({
    width: '100%', 

})


