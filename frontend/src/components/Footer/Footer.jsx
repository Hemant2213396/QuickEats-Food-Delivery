import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img src = {assets.logo} alt='' style={{ width: "220px"}}/>
            <p>Quick Eats is your go-to food delivery partner, bringing you fresh meals from local favorites and popular restaurants. Our goal is to make ordering simple, quick, and reliable so you can enjoy delicious food anytime. Whether it’s a busy workday snack or a family dinner, we ensure every order is prepared with care and delivered on time. With Quick Eats, great food is always just a few clicks away.</p>
            <div className='footer-social-icons'>
                <img src={assets.facebook_icon} alt='' />
                <img src={assets.twitter_icon} alt='' />
                <img src={assets.linkedin_icon} alt='' />
            </div>
        </div>
        <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+1-212-456-7890</li>
                <li>contact@quickeats.com</li>
            </ul>
        </div>
      </div>
      <hr />
      <p className='footer-copyright'>Copyright 2025 © Quick Eats. All Rights Reserved.</p>
    </div>
  )
}

export default Footer
