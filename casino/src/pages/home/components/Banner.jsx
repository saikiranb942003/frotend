
import { Typography, Box } from '@mui/material';
import logo from '../../../assets/Vector.svg';
import CustomButton from '../../../components/common/components/CustomButton';
import players from '../../../assets/players.svg'; 
import Vector2 from '../../../assets/Vector2.svg'; 


export default function Banner() {


    return (

        <>
            <Box  sx={{ backgroundImage: `linear-gradient(72.87deg, #3A0101 7.7%, #A50000 89.15%),url(${Vector2})`,  backgroundPosition: 'center',backgroundRepeat: 'no-repeat',backgroundBlendMode:"multiply", backgroundSize: 'cover', height: 'auto', borderRadius: '8px', alignItems: 'center', minHeight: '400px', justifyContent: 'space-between', position: 'relative', display: 'flex' }}>

                <Box sx={{paddingTop: '66px', paddingLeft: '64px', paddingBottom: '66px', }} >
                    <Box sx={{ display: 'flex',  }}>
                        <img src={logo} alt='jeetabet' />
                        <Typography variant='h4' color='white' fontWeight='bold'>
                            jeetabet
                        </Typography>
                    </Box>

                    <Box >
                        <Typography sx={{ color: '#FDB614', fontFamily: 'Exo 2', fontWeight: '800', fontStyle: 'ExtraBold', fontSize: '48px', }}> Turn 75€ into a <br /> 5,000€ Live Account!</Typography>
                    </Box>
                    <Typography variant="body1" sx={{ mb: 3, fontSize: '24px', color: '#FFFFFF' }}>
                        Join the Jeetabet - Skill-Based, Risk-Free, and Transparent!
                    </Typography>

                    <CustomButton >Register Now</CustomButton> 

                   
                </Box> 

                 <Box > 
                        <img src={players} alt='players' ></img>
                 </Box>
            </Box>
        </>
    );
}





