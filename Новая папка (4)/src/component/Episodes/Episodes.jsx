import React from 'react'
import './Episodes.css'
const Episodes = () => {
  return (
    <>
      <div className="epizod" id='epizode'>
        <div className="container">
          <div className="epizod__wrapper">
            <div className="epizod__line">
              <h1>Latest episodes</h1>
              <button>View all episodes</button>
            </div>

            <div className="epizod__box">
              <img src="/himic.png" alt="" />
               <div className="epizod__texts">
              <div className="ah">
                <h4>Gear</h4>
              </div>
              <span>Episode 3</span>
              <h1>Should you get outboard audio gear?</h1>
              <p>Is hardware really worth it when it comes to podcasting? The answer is...it depends. Here’s our reasons on why you might want to consider picking something up.</p>
              <button>View Episode Details</button>
              </div>
            </div>

            <div className="epizod__box">
              <img src="/micro.png" alt="" />
              <div className="epizod__texts">
              <div className="ah">
                <h4>Tips & Tricks</h4>
              </div>
              <span>Episode 2</span>
              <h1>Mic tricks to take you to the next level</h1>
              <p>Stop rolling with those default settings on your mic. These small tweaks will take you from sounding good to great.</p>
              <button>View Episode Details</button>
              </div>
            </div>

            <div className="epizod__box">
              <img src="/Nigga.png" alt="" />
              <div className="epizod__texts">
                <h4 className="ah">Gear</h4>
                <span>Episode 1</span>
                <h1>The best microphone under $200</h1>
                <p>With so many microphones on the market, how are you supposed to know what’s the best? Take a look at our top picks.</p>
                <button>View Episode Details</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Episodes
