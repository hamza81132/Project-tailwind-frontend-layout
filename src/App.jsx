import './App.css';
import Footer from './components/Footer';
import Header1 from './components/Header1';
import Header from './components/Header';
import Mainpage from './components/Mainpage';
import Mainpage1 from './components/Mainpage1';
import Mainpage2 from './components/Mainpage2';
import Hero from './components/Hero';
import Menu from './components/Menu';
import BurgerSpecialOffer from './components/BurgerSpecialOffer';
import RestaurantSection from './components/RestaurantChefsSection';
import Testimonial from './components/Testimonial';
import LatestFoodNews from './components/LatestFoodNews';





function App() {

  return(
    <div>
      <Header />
      <Header1 />
      <Mainpage />
      <Mainpage1 />
      <Mainpage2 />
      <Hero/>
      <Menu/>
      <BurgerSpecialOffer/>
      <RestaurantSection/>
      <Testimonial />
      <LatestFoodNews />
      <Footer />
    </div>
  )
  
}

export default App
