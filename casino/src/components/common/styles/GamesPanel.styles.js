

import { styled } from '@mui/material/styles';
import { Box, Button, IconButton, Typography } from '@mui/material';

export const SlotsPanel = styled(Box)({
    width: '1200px',
    height: '301px',

})

export const SlotsPanelHeader = styled(Box)({
    height: '40px',
    width: 'auto',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    justifyContent: 'space-between'
});



export const Heading = styled(Typography)({
    color: '#FFFFFF',
    width: '1000px',
    height: '30px',
    fontFamily: 'Lexend',
    fontWeight: '600',
    fontSize: '20px',

})

export const View = styled(Button)({
    width: 'auto',
    height: 'auto',
    color: '#FFE71A',
    font: 'saira',
    fontWeight: '600',
    fontStyle: 'SemiBold'

})

export const HeaderText = styled(Box)({
    display: 'flex',
    gap: '8px',
    vy: '2px',
    my: '20px',
    alignContent: 'center',
    justifyContent: 'center',

})

export const GameCardBox = styled(Box)({
    height: '208px',
    width: 'auto',
    display: 'flex',
    gap: "12px",
})

export const SlotsPanelFooter = styled(Box)({
    height: '21px',
    width: 'auto',
    display: 'flex',
    paddingTop: '4px',
    justifyContent: 'left',
    alignItems: 'center'

})



export const FooterText = styled(Typography)({
    color: '#EFEFEF',
    height: '21px',
    width: 'auto',
    left: '20px',
    fontWeight: '500',
    fontSize: '14px',
    fontStyle: 'Medium',
    fontFamily: 'Saira',
    paddingLeft: '4px',

})

export const ArrowButton = styled(Box)({
    border: "rgba(51, 55, 68, 1))",
    borderRadius: "32px", 
    width: 'auto', 

})

export const BackArrowButton = styled(IconButton)({
    size: "small",
    color: "rgba(255, 255, 255, 1))",
    
}) 

export const ForewardArrowButton = styled(IconButton) ({
    // size: "small", 
     color: "#fff",
})






