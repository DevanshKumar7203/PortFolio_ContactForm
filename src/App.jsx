import React, { useState } from 'react'
import './App.css'
import contactImg from './assets/contactlogo.png'
import { ArrowBigLeft } from 'lucide-react'

function App() {
  const [username, setusername] = useState('');
  const [email, setemail] = useState('');
  const [phoneNo, setphoneNo] = useState('');
  const [message, setmessage] = useState('');

  const usernameHandler = (e) => {
    setusername(e.target.value)
  }
  const emailHandler = (e) =>(
    setemail(e.target.value)
  )
  const phoneNoHandler = (e) => {
    setphoneNo(e.target.value)
  }
  const messageHandler = (e) => {
    setmessage(e.target.value)
  }

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(username, email, phoneNo, message);
    setusername('')
    setemail('')
    setphoneNo('')
    setmessage('')
  }

  return (
    <div>
      <div id="contact" className="mybg">
        <div className="container">
          <div>
            <a href="https://myportfoliodevansh.netlify.app/"><h1> <ArrowBigLeft /> MyPortfolio</h1></a>
          </div>
          <div className="contact-form">
            <form
             onSubmit={(e)=>{
              submitHandler(e)
            }}>
              {/* <h2>Contact Us</h2> */}
              <div className=" d-flex justify-content-center">
                <img src={contactImg} className="contactLogo" alt="" />
             </div>
              <div className='formgroup'>
                <label for="name">Your Name:</label>
                <input type="text" value={username}
                 onChange={(e)=>{
                  usernameHandler(e)
                }} className="" placeholder="Enter your Name" />
              </div>

              <div className='formgroup'>
                <label for="email">Your Email:</label>
                <input value={email}
                 onChange={(e)=>{
                  emailHandler(e)
                }} type="email" className="" placeholder="Enter your Email" />
              </div>

              <div className="formgroup">
                <label for="phone">Your Phone Number:</label>
                <input value={phoneNo}
                 onChange={(e)=>{
                  phoneNoHandler(e)
                }} type="tel" className="" placeholder="Enter your Phone Number" />
              </div>

              <div className="formgroup">
                <label for="message">Your Message:</label>
                <textarea value={message}
                 onChange={(e)=>{
                  messageHandler(e)
                }} className="" rows="1" placeholder="Enter Message"></textarea>
              </div>

              <button className="mybtn" type='submit'>Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
