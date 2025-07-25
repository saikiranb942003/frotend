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
import {  BitcoinBox, BitcoinPercentageDecrease, BitcoinText, BitcoinTextBox, BitcoinValue, ListContainer, SidebarMainContainer } from './common/styles/Sidebar.styles';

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
    
    <SidebarMainContainer > 

      <Box sx={{ p: 2, flexShrink: 0 }}>
        <BitcoinBox >
          <img src={bitcoin} alt='bitcoin'  ></img>

          <BitcoinTextBox>
            <BitcoinText variant="caption" color="gray" >
              Bitcoin
            </BitcoinText> 
         
            <Box sx={{display: 'flex', justifyContent: 'space-between'}}>
              <BitcoinValue variant="caption" color="gray" >
                $0.1000
              </BitcoinValue>
              <BitcoinPercentageDecrease variant="caption" color="gray" >
                -1.23%
              </BitcoinPercentageDecrease>
            </Box>
          </BitcoinTextBox>
        </BitcoinBox>

      </Box>

      <Box sx={{display: 'flex'}}>
        <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)',  }} />
          <SearchTextInput icon={search} />
      </Box>  

      <ListContainer>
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
      </ListContainer>

    </SidebarMainContainer>
  );
}
