import { Box, styled, Typography } from "@mui/material";

export const FooterContainer = styled(Box)({
    background: '#1F2330',
    color: '#ccc',
    px: 4,
    py: 6,
    display: 'flex',
    justifyContent: 'center',
    flexDirection: "column",
    marginLeft: '200px',
    padding: '24px 264px'
})

export const FooterImagesBox = styled(Box)({
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 4,
    mb: 4
})

export const IconBox = styled(Box)({
    display: 'flex',
    gap: '80px',
    marginBottom: '8px',
})

export const FooterLogoBox = styled(Box)({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
})

export const LogoTextBox = styled(Typography)({
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: '#FFFFFF',
    //  variant: "h4" 
    fontFamily: 'h4',
    marginBottom: '8px',

})

export const FooterTextBox = styled(Box)({
    marginTop: '44px',
    textAlign: 'center',
    //  maxWidth: '1200px',
    margin: '8px 0px', 
   
    
}) 

export const FooterText = styled(Typography) ({
    marginBottom: '8px',  
    width: '100%', 

})







