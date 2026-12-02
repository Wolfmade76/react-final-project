
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from 'react-router-dom'
import Menu from '../ui/Menu'
import Search from '../ui/Search'

export default function Nav() {
    return (
        <section id="nav">
            <div className="container">
                <div className="nav__row">
                    <div className="title__name--container">
                        <h2 className="title__name">
                            Wolf's Cinema
                        </h2>
                    </div>
                        <Search />
                    <div className="nav__link--container">
                        <div className="nav__links">
                            <div className="nav__link">
                                <Link to="/">Home</Link>
                                <Link to="/movie">Movies</Link>
                                <Link to="/" className='contact__page--link'>Contact</Link>
                            </div>
                        </div>
                        <Menu />
                    </div>

                </div>
            </div>
        </section>
    )
}