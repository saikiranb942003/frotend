import { Box, Paper, styled, TableCell, Typography } from "@mui/material";

export const BetsContainer = styled(Box) ({
    height: 'auto', 
    width: 'auto', 
}) 

export const TabsPanelContainer = styled(Box) ({
    height: 'auto', 
    width: 'auto', 
}) 

export const Tab = styled(Box) ({
    height: '40px', 
    width: '55px',  
    

}) 

export const SpacerBox = styled(Box) ({
    height: '24px', 
    width: 'auto', 

})  

export const BetsTableContainer = styled(Paper) ({
    backgroundColor: '#1a1a1a', 
    // color: 'white', 
    overflowX: 'auto',  
    width: '100%', 
    padding: '16px', 

}) 



export const TableCellContainer = styled(Box) ({
    display: 'flex', 
    height: 'auto', 
    width: 'auto',  
    color: 'white', 
    // justifyContent: 'center', 
    alignItems: 'center', 
    

}) 

export const HeaderTableCell = styled(TableCell) ({
    color: 'white',  
    fontWeight: 400, 
    fontSize: '14px', 


})  

export const BodyTableCell = styled(TableCell) ({
    color: 'white',   
  
     
}) 

export const TableCellText = styled(Typography) ({
    fontWeight: 500, 
    fontSize: '14px',  
    color: 'white',  
}) 

export const ViewBox = styled(Box) ({
    width: 'auto', 
    
})


