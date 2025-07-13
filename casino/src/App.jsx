import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#22232B', width: '100vw' }}>
      <Header />
      <div style={{ display: 'flex', flexDirection: 'row', flex: 1, minHeight: 0 }}>
        <Sidebar />
        <main style={{ flex: 1, padding: 24, overflow: 'auto' }}>
          <h1>Welcome to casino</h1>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default App;