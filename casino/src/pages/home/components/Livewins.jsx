
import { Typography, Box, Button } from '@mui/material';
import Podium from '../../../assets/Podium.svg'; 
import juicyFruits from '../../../assets/juicyFruits.svg';
import wild from '../../../assets/wild.svg';
import fiesta from '../../../assets/fiesta.svg';
import gravity from '../../../assets/gravity.svg';
import gold from '../../../assets/gold.svg';
import gems from '../../../assets/gems.svg';
import gates from '../../../assets/gates.svg';
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { IconButton } from '@mui/material'; 


export default function Livewins() {

    const users = [
        { name: 'user1', amount: '$120.50', image: juicyFruits },
        { name: 'user2', amount: '$250.00', image: wild },
        { name: 'user3', amount: '$85.20', image: fiesta },
        { name: 'user4', amount: '$400.75', image: gravity },
        { name: 'user5', amount: '$95.60', image: gold },
        { name: 'user6', amount: '$180.30', image: gems },
        { name: 'user7', amount: '$210.00', image: gates },
        { name: 'user8', amount: '$70.40', image: juicyFruits },
        { name: 'user2', amount: '$250.00', image: wild },
        { name: 'user3', amount: '$85.20', image: fiesta },
        { name: 'user4', amount: '$400.75', image: gravity },
        

    ];

    return (

        <>

            <Box sx={{ display: 'flex', marginTop: '20px', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ width: 'auto', height: 'auto', display: 'flex', gap: '10px' }} >
                    <img src={Podium} alt='podium' height={20} width={20}></img>
                    <Typography sx={{ color: '#FFFFFF', font: 'Lexend', fontStyle: 'semi-bold', fontSize: '20px', paddingLeft: '2px' }}> Live Wins</Typography>

                </Box>
             <Box  sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Box>
                    <Button sx={{ width: 'auto', height: 'auto', color: '#FFE71A', font: 'saira', fontWeight: '600', fontStyle: 'SemiBold' }}>View All</Button>

                </Box>

                <Box sx={{ border: '1px solid var(--Mono-Primary-90, rgba(51, 55, 68, 1))', borderRadius: '32px' }}>
                    <IconButton size="small" sx={{ color: 'rgba(255, 255, 255, 1))' }} disabled>
                        <ArrowBackIosNewIcon fontSize="inherit" />
                    </IconButton>
                    <IconButton size="small" sx={{ color: "#fff" }}>
                        <ArrowForwardIosIcon fontSize="inherit" />
                    </IconButton>
                </Box> 
             </Box>
            </Box>

            <Box sx={{ justifyContent: '', padding: '4px', background: '#1F2330', display: 'flex', gap: '2px' }}>

                {users.map((user, index) => (

                    <Box key={index} sx={{ width: '106px', height: '148px', textAlign: 'center', }}>
                        <img src={user.image} alt={user.name} width={90} height={90} style={{ borderRadius: 8 }} />
                        <Typography
                            sx={{
                                fontFamily: 'Label Medium',
                                color: '#FFFFFF',
                            }}
                        >
                            {user.name}
                        </Typography>

                        <Typography
                            sx={{
                                fontFamily: 'Label Medium',
                                color: '#00FF00',
                            }}
                        >
                            {user.amount}
                        </Typography>
                    </Box>

                ))}
            </Box>

        </>

    )
};