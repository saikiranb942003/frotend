import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import Frame1 from './components/Frame1';
import Frame2 from './components/Frame2';
import { Box } from '@mui/material';
import CustomTextInput from './components/common/CustomTextInput';  
import search from './assets/search.svg'; 
import Frame4 from './components/Frame4'; 
import { MainContainer } from './App.styles';
import Frame3 from './components/Frame3';
import Frame5 from './components/Frame5';
import Frame6 from './components/Frame6';
import Frame7 from './components/Frame7';
import Frame8 from './components/Frame8';

function App() {


  return (
    <>
      <Box >
        <Header />
      </Box>

      <Box sx={{display: 'flex', width: '600px'}}>
        <Box sx={{ display: 'flex', flex: 1, }}>
          <Sidebar />
        </Box>

        <MainContainer>
          <Frame1 />
          <Frame2 /> 
          <CustomTextInput icon={search} sx={{height: 'auto', width: '1300px'}} />   
          <Frame3 /> 
          <Frame4 />  
          <Frame5 />  
          <Frame6 />  
          <Frame7 /> 
          <Frame5 /> 
          <Frame8 /> 

        </MainContainer> 

      </Box>

      <Box>
        <Footer />
      </Box>

    </>
  );
}

export default App;