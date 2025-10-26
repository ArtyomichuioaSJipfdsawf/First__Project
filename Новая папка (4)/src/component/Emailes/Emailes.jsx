import React from 'react'
import './Emailes.css'

const Emailes = () => {
    return (
        <>
            <div className="email" id='contact'>
                <div className="container">
                    <div className="email__wrapper">
                        <div className="email__box1">
                            <span>Email Newsletter</span>
                            <h1>Subscribe for updates</h1>
                        </div>

                        <div className="email__box2">
                            <input type="text" placeholder='Name' />
                            <input type="text" placeholder='Email' />
                            <button>Submit</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Emailes