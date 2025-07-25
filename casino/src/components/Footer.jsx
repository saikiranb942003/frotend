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
import { FooterContainer, FooterImagesBox, FooterLogoBox, FooterText, FooterTextBox, IconBox, LogoTextBox } from './common/styles/Footer.styles';

const arrayItems = [
  { title: 'AWARENESS', links: ['The Signs', 'Take Control', 'Quiz Time'] },
  { title: 'EXPLORE', links: ['Myth or Fact', 'Casino', 'Sports Results', 'Sportsbook'] },
  { title: 'INFORMATION', links: ['Terms of Use', 'Betting Rules', 'Privacy Policy', 'Contact Us'] },
  { title: 'HOW TO', links: ['Deposit', 'Withdraw', 'Place Bet'] },
  { title: 'ABOUT US', links: ['Our Story', 'Our Blog'] },
];

const footerImages = [
  { src: gambleware, alt: "GambleAware" },
  { src: association, alt: "International Betting Integrity" },
  { src: gamban, alt: "Gamban" },
  { src: plus, alt: "18+" }
];

const footerTextArray = [
  {
    text: "Never let anyone steal your joy. Not even us. Call 1-800 GAMBLER (426-4537) if your gambling is stealing your joy.",
    variant: "body2",
    bold: true,
  },
  {
    text: "JeetaBet is owned and operated by JeetaBet International LTD. Registration number: 00000000, registered address: Sea Urchin Street, Ambergris Caye, San Pedro, Belize.",
    variant: "caption",
  },
  {
    text: "JeetaBet is licensed and regulated by the Government of the Autonomous Island of Anjouan, Union of Comoros and operates under License No. AAA-000000-0000. JeetaBet has passed all regulatory compliance and is legally authorized to conduct gaming operations for any and all games of chance and wagering.",
    variant: "caption",
  },
];



export default function Footer() {
  return (
    <FooterContainer >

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


      <FooterImagesBox>
        {
          footerImages.map((image, index) => (
            <img key={index} src={image.src} alt={image.alt} height={60} />))
        }
      </FooterImagesBox>

      <Box sx={{ my: 4 }}>
        <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
      </Box>


      <FooterLogoBox>
        <IconBox>
          <FacebookIcon />
          <LinkedInIcon />
          <InstagramIcon />
          <XIcon />
        </IconBox>

        <LogoTextBox variant="h4" >
          <img src={logo} alt="Jeetabet" height={34.95} width={42.6} />
          jeetabet
        </LogoTextBox>

        <Typography variant="caption" >
          @ 2024 JeetaBet | All Rights Reserved.
        </Typography>
      </FooterLogoBox>


      
        <FooterTextBox >
          {
            footerTextArray.map((data, index) => (
              <FooterText key={index} variant={data.variant} display='block' sx={{ fontWeight: data.bold ? 'bold' : 'normal' }}  >
                {data.text}
              </FooterText>
            ))
          }
          <Typography variant="caption" display="block">
            Support: <Link href="#">support@JeetaBet.com</Link> | Partners: <Link href="#">partners@JeetaBet.com</Link> | Media: <Link href="#">media@JeetaBet.com</Link>
          </Typography>
        </FooterTextBox>
        
    </FooterContainer>
  );
}
