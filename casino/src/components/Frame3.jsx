import { Lobby, Originals, Tabs, Slots, Casino } from "./styles/Frame3.styles";
import home from '../assets/home.svg';
import diamond from '../assets/diamond.svg';
import seven from '../assets/seven.svg'; 
import { Typography } from "@mui/material"; 
import games from '../assets/games.svg';  
import tablegames from '../assets/tablegames.svg';  



export default function Frame3() {

    return (

        <Tabs>
            <Lobby>
                <img src={home} alt="home" width={20} height={20} />
                Lobby 
            </Lobby>
            <Originals>
                <img src={diamond} alt="diamond" width={20} height={20} />
                Jeetabet Originals 
            </Originals> 

            <Slots> 
                   <img src={seven} alt="seven" width={20} height={20} /> 
                   Slots  
            </Slots>  

             <Casino> 
                   <img src={seven} alt="seven" width={20} height={20} /> 
                   Live Casino  
            </Casino>    

             <Casino> 
                   <img src={games} alt="games" width={20} height={20} />  
                   Game Shows  
            </Casino>    

             <Casino> 
                   <img src={tablegames} alt="tablegames" width={20} height={20} /> 
                   Table Games
            </Casino>  



        

            
        </Tabs>
    )
}




