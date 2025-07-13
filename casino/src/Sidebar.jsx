import { Drawer, List, ListItem, ListItemIcon, ListItemText, Box, Typography } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import StarIcon from '@mui/icons-material/Star';
import CasinoIcon from '@mui/icons-material/Casino';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import AccountBoxIcon from '@mui/icons-material/AccountBox';

const menuItems = [
  { text: 'Home', icon: <HomeIcon /> },
  { text: 'Favourites', icon: <StarIcon /> },
  { text: 'Live Casino', icon: <CasinoIcon /> },
  { text: 'Table Games', icon: <SportsEsportsIcon /> },
  { text: 'Promotions', icon: <CardGiftcardIcon /> },
  { text: 'My Profile', icon: <AccountBoxIcon /> },
];

export default function Sidebar() {
  return (
    <Box
      sx={{
        width: 220,
        bgcolor: '#23262F',
        color: 'white',
        height: '100%',
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box sx={{ p: 2 }}>
        <Typography variant="subtitle1" fontWeight="bold" color="#F5A623">
          $3,000.12
        </Typography>
        <Typography variant="caption" color="gray">
          Bitcoin
        </Typography>
      </Box>
      <List>
        {menuItems.map(({ text, icon }) => (
          <ListItem button key={text}>
            <ListItemIcon sx={{ color: 'white' }}>{icon}</ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}