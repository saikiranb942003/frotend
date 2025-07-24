import { Box, Grid, Typography, Link, Divider } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import XIcon from '@mui/icons-material/X';
import logo from '../assets/Vector.svg';
import gambleware from '../assets/gambleware.svg';
import association from '../assets/association.svg';
import plus from '../assets/plus.svg';
import gamban from '../assets/gamban.svg';

const arrayItems = [
  { title: 'AWARENESS', links: ['The Signs', 'Take Control', 'Quiz Time'] },
  { title: 'EXPLORE', links: ['Myth or Fact', 'Casino', 'Sports Results', 'Sportsbook'] },
  { title: 'INFORMATION', links: ['Terms of Use', 'Betting Rules', 'Privacy Policy', 'Contact Us'] },
  { title: 'HOW TO', links: ['Deposit', 'Withdraw', 'Place Bet'] },
  { title: 'ABOUT US', links: ['Our Story', 'Our Blog'] },
];


export default function Footer() {
  return (
    <Box sx={{ bgcolor: '#1F2330', color: '#ccc', px: 4, py: 6, display: 'flex', justifyContent: 'center', flexDirection: "column", marginLeft: '200px', padding: '24px 264px' }} component="footer" >

      <Grid container spacing={4} justifyContent="space-between" >
        {
          arrayItems.map((section) => (
            <Grid item xs={6} sm={4} md={2} key={section.title}>
              <Typography fontWeight="bold" gutterBottom>
                {section.title}
              </Typography>
              {section.links.map((link) => (
                <Typography variant="body2" key={link} sx={{ mb: 0.5 }}>
                  {link}
                </Typography>
              ))}
            </Grid>
          ))}
      </Grid>


      <Box sx={{ my: 4 }}>
        <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
      </Box>


      <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 4, mb: 4 }}>
        <img src={gambleware} alt="GambleAware" height={60} />
        <img src={association} alt="International Betting Integrity" height={60} />
        <img src={gamban} alt="Gamban" height={60} />
        <img src={plus} alt="18+" height={60} />
      </Box>

      <Box sx={{ my: 4 }}>
        <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
      </Box>


      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
        <Box sx={{ display: 'flex', gap: 8, mb: 1 }}>
          <FacebookIcon />
          <LinkedInIcon />
          <InstagramIcon />
          <XIcon />
        </Box>

        <Typography variant="h4" sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#FFFFFF' }}>
          <img src={logo} alt="Jeetabet" height={34.95} width={42.6} />
          jeetabet
        </Typography>



        <Typography variant="caption" sx={{ mt: 1 }}>
          @ 2024 JeetaBet | All Rights Reserved.
        </Typography>
      </Box>


      <Box sx={{ mt: 3, textAlign: 'center', maxWidth: '800px', mx: 'auto' }}>
        <Typography variant="body2" sx={{ fontWeight: 'bold', mb: 1 }}>
          Never let anyone steal your joy. Not even us. Call 1-800 GAMBLER (426-4537) if your gambling is stealing your joy.
        </Typography>
        <Typography variant="caption" display="block" sx={{ mb: 1 }}>
          JeetaBet is owned and operated by JeetaBet International LTD. registration number: 00000000, registered address: Sea Urchin street, Ambergris Caye, San Pedro, Belize.
        </Typography>
        <Typography variant="caption" display="block" sx={{ mb: 1 }}>
          JeetaBet is licensed and regulated by the Government of the Autonomous Island of Anjouan, Union of Comoros and operates under License No. AAA-000000-0000. JeetaBet has passed all regulatory compliance and is legally authorized to conduct gaming operations for any and all games of chance and wagering.
        </Typography>
        <Typography variant="caption" display="block">
          Support: <Link href="#">support@JeetaBet.com</Link> | Partners: <Link href="#">partners@JeetaBet.com</Link> | Media: <Link href="#">media@JeetaBet.com</Link>
        </Typography>
      </Box>
    </Box>
  );
}
