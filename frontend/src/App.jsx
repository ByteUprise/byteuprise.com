import Header from './components/header/Header'; // Use the correct path
import Hero from './components/homeComponents/Hero';
import AboutUs from './components/aboutus/AboutUs'; // Match case of the actual file

const App = () => {
  return (
    <div className="min-w-screen overflow-x-hidden">
      <Header />
      <Hero />
      <AboutUs />
    </div>
  );
};

export default App;
