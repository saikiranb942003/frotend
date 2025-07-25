import { Box, styled, Typography } from "@mui/material";

export const SidebarMainContainer = styled(Box)({
    width: "250px",
    backgroundColor: ' #1F2330',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    borderRight: '1px solid black',
    height: 'calc(100vh - 70px)',
    overflowY: "scroll"
})

export const BitcoinBox = styled(Box)({
    display: 'flex',
    gap: '8px'
})

export const BitcoinTextBox = styled(Box)({

    width: '164px',
    height: '21px'
})

export const BitcoinText = styled(Box)({
    color: '#FFFFFF',
    fontSize: '14px',
    fontWeight: '600',
    lineHeight: '150%',
    width: '164px',
    height: '21px',
    paddingBottom: '4px',

})

export const BitcoinValue = styled(Typography)({
    color: '#FFFFFF',
    fontSize: '14px',
    fontWeight: '400',
    lineHeight: '150%',
    width: '53px',
    height: '21px'
})

export const BitcoinPercentageDecrease = styled(Typography)({
    color: ' #D32C46',
    fontSize: '14px',
    fontWeight: '400',
    lineHeight: '150%',
    width: '107px',
    height: '21px',
    paddingLeft: '6px'
})

export const ListContainer = styled(Box)({
    flex: 1,
    overflowY: 'auto', 
    '&::-webkit-scrollbar': { width: 0, height: 0 },
    scrollbarWidth: 'none',
})



