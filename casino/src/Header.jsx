import { AppBar, Toolbar, Typography, Box, IconButton, Avatar, Button } from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SportsFootballIcon from '@mui/icons-material/SportsFootball';

export default function Header() {
  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar sx={{ justifyContent: 'space-between', bgcolor: '#181A20' }}>
        <Box display="flex" alignItems="center" gap={2}>
          <SportsFootballIcon sx={{ color: '#F5A623' }} />
          <Typography variant="h6" color="white" fontWeight="bold">
            jeetabet
          </Typography>
        </Box>
        <Box display="flex" alignItems="center" gap={2}>
          <Button variant="contained" color="warning" size="small">Cashier</Button>
          <IconButton>
            <AccountCircleIcon sx={{ color: 'white' }} />
          </IconButton>
          <Avatar sx={{ bgcolor: '#F5A623', width: 32, height: 32 }}>B</Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}