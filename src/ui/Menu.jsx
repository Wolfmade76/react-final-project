import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'

export default function Menu() {
  function openMenu() {
    document.body.classList.add('active')
  }
  function closeMenu() {
    document.body.classList.remove('active')
  }
  return (
    <>
      <div className="open__menu">
        <FontAwesomeIcon icon="bars" onClick={openMenu} />
        <div className="menu">
          <ul className="menu__links">
            <li className="menu__link">
              <Link to='/'onClick={closeMenu}>Home</Link>
            </li>
            <li className="menu__link">
              <Link to='/movie' onClick={closeMenu}>Movies</Link>
            </li>
            <li className="menu__link">
              <Link to='/' onClick={closeMenu}>Contact</Link>
            </li>
          </ul>
          </div>
          <div className="close__menu">
            <FontAwesomeIcon icon="times" onClick={closeMenu} />
          </div>
        </div>
    </>
  )
}
