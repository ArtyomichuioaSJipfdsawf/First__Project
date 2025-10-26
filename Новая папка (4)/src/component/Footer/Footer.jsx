import React from 'react'
import './Footer.css'

const Footer = () => {
    return (
        <>
            <div className="footer">
                <div className="container">
                    <div className="footer__wrapper">
                        <div className="footer__block1">
                            <img src="/logo.svg" alt="" />
                            <div className="super__logos">
                                <img src="/insta.png" alt="" />
                                <img src="/ptichka.png" alt="" />
                                <img src="/face.png" alt="" />
                            </div>
                        </div>

                        <div className="footer__trick">
                            <div className="footer__block2">
                                <p>Home</p>
                                <p>About</p>
                                <p>Episodes</p>
                                <p>Contact</p>
                            </div>

                            <div className="footer__block3">
                                <p>Style Guide</p>
                                <p>Instructions</p>
                                <p>Changelog</p>
                                <p>Credit</p>
                                <p>Powered by Webflow</p>
                                <p>Licenses</p>
                            </div>

                            <div className="footer__block4">
                                <img src="/5.png" alt="" />
                                <img src="/1.png" alt="" />
                                <img src="/2.png" alt="" />
                                <img src="/3.png" alt="" />
                                <img src="/4.png" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer