import React from 'react'
import './App.css'
import contactImg from './assets/contactlogo.png'
import { ArrowBigLeft } from 'lucide-react'

function App() {
  return (
    <div>
      <div id="contact" className="mybg">
        <div className="container">
          <div>
            <a href=""><h1> <ArrowBigLeft /> MyPortfolio</h1></a>
          </div>
          <div className="contact-form">
            <form>
              {/* <h2>Contact Us</h2> */}
              <div className=" d-flex justify-content-center">
                <img src={contactImg} className="contactLogo" alt="" />
             </div>
              <div className='formgroup'>
                <label for="name">Your Name:</label>
                <input type="text" class="" placeholder="Enter your Name" />
              </div>

              <div className='formgroup'>
                <label for="email">Your Email:</label>
                <input type="email" class="" placeholder="Enter your Email" />
              </div>

              <div className="formgroup">
                <label for="phone">Your Phone Number:</label>
                <input type="tel" class="" placeholder="Enter your Phone Number" />
              </div>

              <div className="formgroup">
                <label for="message">Your Message:</label>
                <textarea class="" rows="1" placeholder="Enter Message"></textarea>
              </div>

              <button class="mybtn" type='submit'>Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
