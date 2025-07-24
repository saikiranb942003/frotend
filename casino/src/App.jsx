import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import { FooterBox, HomeContainer, MainContainer, MiddleBox, SideBarBox, } from './App.styles';
import Home from './pages/home'; 

function App() { 
  
  return (
    <>
      <MainContainer>
        <Header /> 

        <MiddleBox>
          <SideBarBox >
            <Sidebar />
          </SideBarBox>

          <HomeContainer>
             <Home />
          </HomeContainer>

        </MiddleBox>

        <FooterBox>
          <Footer />
        </FooterBox> 

      </MainContainer>

    </>
  );
}

export default App;