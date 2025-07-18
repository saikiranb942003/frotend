import { Typography, Box } from '@mui/material';
import seven from '../assets/seven.svg';
import { SectionHeader, Heading, Slots, View, LC, GameCards } from './styles/Frame4.styles'; 
import poker from '../assets/poker.svg';  
import mini from '../assets/mini.svg'; 
import craps from '../assets/craps.svg';  
import aviator from '../assets/aviator.svg'; 

export default function Frame4() { 
    const images = [poker,mini,craps,aviator,poker,mini, craps, aviator] 
    return (
        <Slots>
            <SectionHeader >

                <LC>
                    <img src={seven} alt='image' height={20} width={20} />
                    <Heading>Jeetabet Originals</Heading>
                </LC>

                <Box>
                    <View >View All</View>
                </Box>
            </SectionHeader>  

            <GameCards> 
              
              {images.map((img,index) => (
                   
                   <img src={img} key={index} alt={`game - ${index + 1}`} />
              ))}
                
            </GameCards>  

            




        </Slots>
    );
}
