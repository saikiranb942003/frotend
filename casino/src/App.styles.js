import { Box, styled } from "@mui/material"

export const HomeContainer = styled(Box)({
//    margin:"20px 60px",
//     flexGrow: 1,
//     height: 'calc(100vh - 70px)',
//     overflowY: "auto",
//     scrollbarWidth: 'none',        
//     msOverflowStyle: 'none',     
//     '&::-webkit-scrollbar': {     
//         display: 'none',
//     }, 

     margin: '20px auto', 
     padding: '0 66px', 

}) 

export const MainContainer = styled(Box) ({ 
    overflowY: "auto",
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


