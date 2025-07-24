
import home from '../../../assets/home.svg';
import diamond from '../../../assets/diamond.svg';
import seven from '../../../assets/seven.svg';
import games from '../../../assets/games.svg';
import tablegames from '../../../assets/tablegames.svg';
import { Tab, TabsPanel } from "../styles/TabsPane.styles";



export default function TabsPane() {
    const tabItems = [
        { icon: home, text: 'Lobby' },
        { icon: diamond, text: 'Jeetabet Originals' },
        { icon: seven, text: 'Slots' },
        { icon: games, text: 'Live Casino' },
        { icon: tablegames, text: 'Table Games' }
    ]

    return (

        <TabsPanel>  
                {
                    tabItems.map((tab) => (
                        <Tab key={tab.text}> 
                            <img src={tab.icon} alt={tab.text} width={20} height={20} /> 
                            {tab.text}
                        </Tab>
                        
                    ))
                }   
        </TabsPanel>
    )
}




