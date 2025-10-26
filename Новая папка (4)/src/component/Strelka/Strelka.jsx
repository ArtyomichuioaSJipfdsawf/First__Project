import React from 'react'
import './Strelka.css'

const Strelka = () => {
  return (
    <>
      <div className="meet" id='about'>
        <div className="container">
          <div className="meet__wrapper">
            <div className="meet__box">
              <img src="/Frame.png" className='meet__line' alt="" />

              <span>Meet your host</span>

              <h1>Jacob Paulaner</h1>

              <p>Jacob has a background in audio engineering, and has been podcasting  since the early days.</p>

              <p>He’s here to help you level up your game by sharing everything he’s  learned along the way.</p>
            </div>
            <img src="/Frame (1).png" alt="" className='meet__image' />

          </div>
        </div>
      </div>
    </>
  )
}

export default Strelka