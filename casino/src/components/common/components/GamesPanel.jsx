import { Box, IconButton } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import {
    Heading,
    View,
    SlotsPanel,
    SlotsPanelFooter,
    FooterText,
    SlotsPanelHeader,
    HeaderText,
    ArrowButton,
    BackArrowButton,
    ForewardArrowButton,
    GameCardBox,
} from "../styles/GamesPanel.styles";

import green from "../../../assets/green.svg";
import { ViewBox } from "../styles/BetsTable.styles";
import GameCards from "./GameCards";

export default function GamesPanel({ title, icon, array }) {
    return (
        <SlotsPanel>
            <SlotsPanelHeader>
                <HeaderText>
                    <img src={icon} alt="heading-icon" height={20} width={20} />
                    <Heading>{title}</Heading>
                </HeaderText>

                <ViewBox>
                    <View>View All</View>
                </ViewBox>

                <ArrowButton >
                    <BackArrowButton size="small">
                        <ArrowBackIosNewIcon fontSize="inherit" />
                    </BackArrowButton>
                    <ForewardArrowButton size="small" >
                        <ArrowForwardIosIcon fontSize="inherit" />
                    </ForewardArrowButton>
                </ArrowButton>
            </SlotsPanelHeader>

            <GameCardBox>
                {array?.map((data, index) => (
                    <GameCards data={data} index={index}/>
                ))}
            </GameCardBox>

            <SlotsPanelFooter>
                <img src={green} alt="green" height={16} width={16} />
                <FooterText>304 Playing</FooterText>
            </SlotsPanelFooter>
        </SlotsPanel>
    );
}
