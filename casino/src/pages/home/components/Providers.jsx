import { Provider,  Heading, View, Cards, ProviderBox } from "../styles/Providers.styles";
import provider from '../../../assets/provider.svg'; 
import { Box } from '@mui/material';
import nolimit from '../../../assets/nolimit.svg';
import flash from '../../../assets/flash.svg';
import thunder from '../../../assets/thunder.svg';
import betgames from '../../../assets/betgames.svg';
import evalation from '../../../assets/evalation.svg';
import tiger from '../../../assets/tiger.svg'; 
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos"; 
import { IconButton } from '@mui/material';
import { HeaderName, SlotsPanelHeader } from "../../../components/common/styles/GamesPanel.styles";


export default function Providers() {
    const images = [nolimit, flash, thunder, betgames, evalation, nolimit, tiger,];
    return (
        <Provider>
            <SlotsPanelHeader>
                <HeaderName>
                    <img src={provider} alt='image' height={20} width={20} />
                    <Heading>Providers</Heading>
                </HeaderName>
                <Box>
                    <View>View All</View>
                </Box>

                <Box sx={{ border: '1px solid var(--Mono-Primary-90, rgba(51, 55, 68, 1))', borderRadius: '32px' }}>
                    <IconButton size="small" sx={{ color: 'rgba(255, 255, 255, 1))' }} disabled>
                        <ArrowBackIosNewIcon fontSize="inherit" />
                    </IconButton>
                    <IconButton size="small" sx={{ color: "#fff" }}>
                        <ArrowForwardIosIcon fontSize="inherit" />
                    </IconButton>
                </Box>
            </SlotsPanelHeader>

            <Cards >
                {images.map((img, index) => (
                    <ProviderBox key={index}>
                        <img src={img} alt={`provider - ${index + 1}`} />
                    </ProviderBox>
                ))}


            </Cards>
        </Provider>
    );
}