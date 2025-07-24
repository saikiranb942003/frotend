import { Provider } from "./styles/Providers.styles";
import Banner from "./components/Banner";
import CustomTextInput from "../../components/common/components/AmountTextInput";
import Jeetabet from "./screens/Jeetabet";
import LiveGames from "./screens/LiveGames";
import SlotGames from "./screens/SlotGames";
import TableGames from "./screens/TableGames";
import Livewins from "./components/Livewins";
import Providers from "./components/Providers";
import TabsPane from "./components/TabsPane";
import SearchTextInput from "../../components/common/components/SearchTextInput"; 
import search from '../../assets/search.svg'; 
import BetsTable from "../../components/common/components/BetTable";

export default function Home() {
    return (
        <>
            <Banner />
            <Livewins />
             <SearchTextInput icon={search} sx={{ height: 'auto', width: '1200px' }} />
            <TabsPane /> 
            <Jeetabet />  
            <SlotGames /> 
            <LiveGames /> 
            <Providers />  
            <SlotGames /> 
            <TableGames />  
            <BetsTable />
        </>

    )
}