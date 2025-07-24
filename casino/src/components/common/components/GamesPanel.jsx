import { Box, IconButton } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import {
    Heading,
    View,
    GameCards,
    HeaderName,
    SlotsPanel,
    SlotsPanelFooter,
    FooterText,
    SlotsPanelHeader,
} from "../styles/GamesPanel.styles";

import green from "../../../assets/green.svg";

export default function GamesPanel({ title, icon, images }) {
    return (
        <SlotsPanel>
            <SlotsPanelHeader>
                <HeaderName>
                    <img src={icon} alt="heading-icon" height={20} width={20} />
                    <Heading>{title}</Heading>
                </HeaderName>

                <Box>
                    <View>View All</View>
                </Box>

                <Box
                    sx={{
                        border: "1px solid var(--Mono-Primary-90, rgba(51, 55, 68, 1))",
                        borderRadius: "32px",
                    }}
                >
                    <IconButton
                        size="small"
                        sx={{ color: "rgba(255, 255, 255, 1))" }}
                        disabled
                    >
                        <ArrowBackIosNewIcon fontSize="inherit" />
                    </IconButton>
                    <IconButton size="small" sx={{ color: "#fff" }}>
                        <ArrowForwardIosIcon fontSize="inherit" />
                    </IconButton>
                </Box>
            </SlotsPanelHeader>

            <GameCards>
                {images.map((img, index) => (
                    <img src={img} key={index} alt={`game - ${index + 1}`} />
                ))}
            </GameCards>


            {/* <Box>

                {Array.map(data => {
                    return <GameCards></GameCards>
                })}
            </Box> */}
            <SlotsPanelFooter>
                <img src={green} alt="green" height={16} width={16} />
                <FooterText>304 Playing</FooterText>
            </SlotsPanelFooter>
        </SlotsPanel>
    );
}
