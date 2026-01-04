import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Services from '../components/Services/Services';
import Features from '../components/Features/Features';
import Testimonial from '../components/Testimonial/Testimonial';
import Contact from '../components/Contact/Contact';
import './App.css'

function App() {
  

  return (
    <>
     {/* parent div here  */}
    <div id='container'>
       {/* main section start here  */}
      <div id='main'>
         {/* First Navigation section here  */}
                <div id='navbar'>
                    <Navbar />
                </div>
                 {/* header section here  */}
                <div id='home'>
                    <Hero />
                </div>

                {/* About section here  */}
                <div id='about'> 
                <   About />
                </div>
                 {/* Service section here  */}
                <div id='service'>
                    <Services />
                </div>

                <hr/>  {/* line break on main here  */}
                
                 {/* Features section here  */}
                <div id = 'features'>
                    <Features />
                </div>

                <hr />
                 
                  {/* Testimonial section here  */}

                <div id='testimonial'>
                    <Testimonial />
                </div>

                   {/* Contact section here  */}

                <div id='contact'>
                    <Contact />
                </div>
                {/* contact section ends here */}
      
      {/* main section end here */}
      </div> 
    
    {/* container ends here */}
    </div>
    
    </>
  )
}

export default App
