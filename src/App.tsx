import Navbar from './Components/Navbar'
import Hero from './Components/Hero';
import Cards from './Components/Cards';
import AboutUs from './Components/About us';
import Products from './Components/Products';
import Review from './Components/Review';
import ImpactSection from './Components/ImpactSection';
import Footer from './Components/Footer';

function App() {
  

  return (
    <div className='p-4'>
      <Navbar />
      <Hero />
      <Cards />
      <AboutUs />
      <Products />
      <Review />
      <ImpactSection />
      <Footer />
    </div>
  )
}

export default App
