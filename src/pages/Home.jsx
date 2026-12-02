import React from 'react'
import horror from "../assets/horror.png"
import comedy from "../assets/comedy.png"
import action from "../assets/action.png"
import romance from "../assets/romance.png"
import drama from "../assets/drama.png"
import western from "../assets/western.png"
export default function Home() {
  return (
    <section id='home'>
      <div className="container">
        <div className="row">
          <div className="genre__img--container">
            <div className="genre__img--wrapper">
              <img src={horror} alt=""  className='genre__img'/>
              <img src={comedy} alt="" className='genre__img'/>
              <img src={action} alt="" className='genre__img' />
              <img src={romance} alt="" className='genre__img' />
              <img src={drama} alt="" className='genre__img' />
              <img src={western} alt="" className='genre__img' />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
