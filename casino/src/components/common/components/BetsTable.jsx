
import {   BetsContainer, BetsTableContainer,  SpacerBox } from "../styles/BetsTable.styles"; 
import BetTable from "./components/BetTable";
import TabsPanel from "./components/TabsPanel";

export default function BetsTable() {

    return (
        <BetsContainer>
            
           <TabsPanel /> 
            <SpacerBox />   
            <BetTable /> 
          
        </BetsContainer>
    )
}



