import React from 'react'
import { Link } from 'react-router-dom';

function FooterComponent() {
  return (
    <>
    <footer className="footerContainer">
        <div className="backGroundImage">

        </div>
        <div className="footer-Box">
            
                
                <div className="box">
                    <ul>
                        <li><Link className='link-text' to="/">Contact Us</Link></li>
                        <li><Link className='link-text' to="/">FAQ</Link></li>
                        <li><Link className='link-text' to="/">Shipping Policy</Link></li>
                        <li><Link className='link-text' to="/">Returns & Exchanges</Link></li>
                    </ul>
                </div>
                <div className="box">
                    <ul>
                        <li><Link className='link-text' to="/">Privacy Policy</Link></li>
                        <li><Link className='link-text' to="/">Terms of Service</Link></li>
                        <li><Link className='link-text' to="/">Size Guide</Link></li>
                    </ul>
                </div>
                
            
        </div>
    </footer>
    </>
  )
}

export default FooterComponent