import { Box, Button, IconButton, Typography } from '@mui/material';
import { styled } from '@mui/system';

export const HeaderContainer = styled(Box)({
    display: 'flex',
    marginTop: '20px',
    alignItems: 'center',
    justifyContent: 'space-between',

})

export const TitleBox = styled(Box)({
    display: 'flex',
    gap: '10px',
    width: 'auto',
    height: 'auto',

})

export const TitleText = styled(Typography)({
    color: '#FFFFFF',
    fontFamily: 'Lexend',
    fontWeight: 600,
    fontSize: '20px',
    paddingLeft: '2px',

})

export const HeaderRightBox = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    gap: '10px',

})

export const ViewAllButton = styled(Button)({
    width: 'auto',
    height: 'auto',
    color: '#FFE71A',
    fontFamily: 'Saira',
    fontWeight: 600,

})

export const ArrowsContainer = styled(Box)({
    border: '1px solid rgba(51, 55, 68, 1)',
    borderRadius: '32px',
});

export const StyledIconButton = styled(IconButton)({
    color: '#FFFFFF',
});

export const UsersListContainer = styled(Box)({
    display: 'flex',
    gap: '2px',
    background: '#1F2330',
    padding: '4px',
});

export const UserCard = styled(Box)({
    width: '106px',
    height: '148px',
    textAlign: 'center',
});

export const UserName = styled(Typography)({
    color: '#FFFFFF',
    fontFamily: 'Label Medium',
})

export const UserAmount = styled(Typography)({
    color: '#00FF00',
    fontFamily: 'Label Medium',
});
