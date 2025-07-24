
import { Tab, TabsPanel } from "../../../styles/TabsPane.styles"
import { TabsPanelContainer } from "../../../../../components/common/styles/BetsTable.styles"

export default function TabsPanel() {
    const tabItems = ['Bets', 'My Bets', 'High Rollers', 'Weekly Race']

    return (

        <TabsPanelContainer>
            {
                tabItems.map((tab) => (
                    <Tab >
                        {tab}
                    </Tab>
                ))
            }
        </TabsPanelContainer>
    )
}




