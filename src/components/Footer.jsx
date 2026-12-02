import React from 'react'
import logo from '../assets/wolf cinema.png'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <section id='footer'>
    <div className="container">
      <div className="footer__row">
        <div className="footer__logo">
          <img src={logo} alt="" className='footer__logo--img' />
          </div>
          <div className="footer__links">
            <div className="footer__link">
              <Link to="/">Home</Link>
              <Link to="/movie">Movies</Link>
                <Link to="/" className='contact__page--link'>Contact</Link>
            </div>
          </div>
      </div>
      </div>
      </section>
  )
}

