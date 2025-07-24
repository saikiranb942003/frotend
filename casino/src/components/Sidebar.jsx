import { Box, Typography, List, ListItem, ListItemIcon, ListItemText, Divider } from '@mui/material';
import home from '../assets/home.svg';
import favourites from '../assets/faviroutes.svg';
import livecasino from '../assets/livecasino.svg';
import tablegames from '../assets/tablegames.svg';
import promotions from '../assets/promotions.svg';
import profile from '../assets/profile.svg';
import roulette from '../assets/roulette.svg';
import mines from '../assets/mines.svg';
import blackjack from '../assets/blackjack.svg';
import crash from '../assets/crash.svg';
import plinko from '../assets/plinko.svg';
import bitcoin from '../assets/bitcoin.svg';
import search from '../assets/search.svg'; 
import SearchTextInput from './common/components/SearchTextInput';

const menuItems = [
  { text: 'Home', icon: home },
  { text: 'Favourites', icon: favourites },
  { text: 'Rewards', icon: favourites },
  { text: 'Plinko', icon: plinko },
  { text: 'Mines', icon: mines },
  { text: 'Hi/Lo', icon: favourites },
  { text: 'Blackjack', icon: blackjack },
  { text: 'Crash', icon: crash },
  { text: 'Tower', icon: favourites },
  { text: 'Slots', icon: favourites },
  { text: 'Live Casino', icon: livecasino },
  { text: 'Table Games', icon: tablegames },
  { text: 'Baccarat', icon: favourites },
  { text: 'Roulette', icon: roulette },
  { text: 'My Profile', icon: profile },
  { text: 'Promotions', icon: promotions },
];


export default function Sidebar() {
  return (
    <Box
      sx={{
        width: "250px",
        bgcolor: ' #1F2330',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        borderRight: '1px solid black',
         height:'calc(100vh - 70px)',
         overflowY:"scroll"

      }}
    >


      <Box sx={{ p: 2, flexShrink: 0 }}>
        <Box sx={{ display: 'flex', gap: '8px' }}>
          <img src={bitcoin} alt='bitcoin'  ></img>

          <Box sx={{ gap: '8px', width: '164px', height: '21px' }}>
            <Typography variant="caption" color="gray" sx={{ color: '#FFFFFF', fontSize: '14px', fontWeight: '600', lineHeight: '150%', width: '164px', height: '21px' }}>
              Bitcoin
            </Typography> <br></br>
         
            <Box sx={{display: 'flex', justifyContent: 'space-between'}}>
              <Typography variant="caption" color="gray" sx={{ color: '#FFFFFF', fontSize: '14px', fontWeight: '400', lineHeight: '150%', width: '53px', height: '21px' }}>
                $0.1000
              </Typography>
              <Typography variant="caption" color="gray" sx={{ color: ' #D32C46', fontSize: '14px', fontWeight: '400', lineHeight: '150%', width: '107px', height: '21px', paddingLeft: '6px' }}>
                -1.23%
              </Typography>
            </Box>
          </Box>
        </Box>

      </Box>

      <Box sx={{display: 'flex'}}>
        <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)',  }} />
          <SearchTextInput icon={search} />
      
      </Box>  

      <Box sx={{
        flex: 1, overflowY: 'auto', '&::-webkit-scrollbar': { width: 0, height: 0 },
        scrollbarWidth: 'none',
      }} >
        <List>
          {menuItems.map(({ text, icon }) => (
            <ListItem button key={text} sx={{ px: 2 }}>
              <ListItemIcon>
                <Box
                  component="img"
                  src={icon}
                  alt={text}
                  sx={{ width: 24, height: 24 }}
                />
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItem>
          ))}
        </List>
      </Box>

    </Box>
  );
}
