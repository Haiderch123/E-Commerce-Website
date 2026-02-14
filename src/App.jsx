
import { Contact, Video } from 'lucide-react'
import './App.css'
import Carouselitems from './components/carouselitems'
import Carouselsweaters from './components/Carouselsweaters'
import Faq from './components/Faq'
import Featuredcolection from './components/featuredcolection'
import Freeshipping from './components/Freeshipping'
import Haveaquestion from './components/Haveaquestion'
import Header from './components/header'
import Image1 from './components/image1'
import Nav from './components/nav'
import Sweaterscollection from './components/sweaterscollection'
import Trustedby from './components/Trustedby'
import Herosection from './components/video'
import Worldofinspiration from './components/Worldofinspiration'
import Influencerchoice from './components/Influencerchoice'
import Customerssaying from './components/Customerssaying'
import Footer from './components/Footer'


function App() {
  

  return (
    <>
     <Nav />
     <Header />
     <Image1 />
     <Featuredcolection />
      <Herosection />
    <Carouselitems />
    <Sweaterscollection />
    <Carouselsweaters />
    <Trustedby />
    <Worldofinspiration />
    <Customerssaying />
    <Influencerchoice />
    <Faq />
    <Haveaquestion />
    <Freeshipping />
    <Footer />
  
  
     </> 
  )
}
export default App 