import { Providers, SectionHeader, LC, Heading, View, Cards, ProviderBox } from "./styles/Frame7.styles"; 
import seven from '../assets/seven.svg'; 
import { Box } from '@mui/material'; 
import nolimit from '../assets/nolimit.svg';

export default function Frame7() { 
    const images = [nolimit, nolimit, nolimit, nolimit, nolimit, nolimit, nolimit, nolimit];
    return (
        <Providers> 
            <SectionHeader> 
                <LC>
                    <img src={seven} alt='image' height={20} width={20} />
                    <Heading>Provisers</Heading> 
                </LC>
                <Box>
                    <View>View All</View>
                </Box>  
            </SectionHeader>  

            <Cards >   
                {images.map((img, index) => (
                    <ProviderBox key={index}>
                        <img src={img} alt={`provider - ${index + 1}`} />
                    </ProviderBox>
                ))} 

                   
           </Cards>
        </Providers>
    );
}