import React, { useState } from 'react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartShopping, faArrowRight , faArrowLeft , faUserGear , faUser, faHome , faBagShopping} from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom';

function Head() {
  const [show , setShow] = useState(true);

  const handleShowSide = () =>{
    setShow(!show);
  }
  return (
    <>

    <div className={`sideBar ${show ? 'sideBar--open' : ''}`}>
        <div className="sideBar__content">
          <div className="sideBar__header">
            
            <button className="sideBar__close" onClick={handleShowSide}>
              <FontAwesomeIcon className='arrow' icon={faArrowRight} />
            </button>
          </div>
          <ul className="sideBar__menu">
            
            <Link to={'/'}>
              <li><FontAwesomeIcon className='icons' icon={faHome} /></li>
            </Link>
            <Link>
              <li><FontAwesomeIcon className='icons' icon={faBagShopping} /></li>
            </Link>
            
            <Link>
              <li><FontAwesomeIcon className='icons' icon={faUserGear} /></li>
            </Link>
            <Link>
              <li><FontAwesomeIcon className='icons' icon={faUser} /></li>
            </Link>
            <Link to={"/Cartcomponent"}>
              <li><FontAwesomeIcon className='icons' icon={faCartShopping} /></li>
            </Link>
          </ul>
        </div>
        
        {/* Overlay */}
        {show && <div className="sideBar__overlay" onClick={handleShowSide}></div>}
      </div>

    <header className={`header ${!show ? 'header--open' : ''}`}>
      <div className="arrowBox" onClick={handleShowSide}>
         <FontAwesomeIcon className='arrow' icon={faArrowLeft} />
      </div>
      <div className="headerBox">
        <h1>Via Shop</h1>
        <div className="List">
          <ul>
            <Link to={'/'}>
              <li><FontAwesomeIcon className='icons' icon={faHome} />Home</li>
            </Link>
            <Link>
              <li><FontAwesomeIcon className='icons' icon={faBagShopping} />Products</li>
            </Link>
            
            <Link>
              <li><FontAwesomeIcon className='icons' icon={faUserGear} />Manager</li>
            </Link>
            <Link>
              <li><FontAwesomeIcon className='icons' icon={faUser} />Sign in</li>
            </Link>
            <Link to={"/Cartcomponent"}>
              <li><FontAwesomeIcon className='icons' icon={faCartShopping} />Cart</li>
            </Link>
            
          </ul>
        </div>

        <div className="event">
          <div className="winter-event">
            <h3>Winter offers</h3>
            <h4>Special price</h4>
            <h4>25% discount on clothing</h4>
            <h4>10% dicount on heating tools</h4>
          </div>

          <div className="weekend-event">
            <h3>Weekend offers</h3>
            <h4>Special price</h4>
            <h4>15% discount on Friday Night Outfits</h4>
            <h4>5% dicount on BBQ & Grilling</h4>
          </div>

          <div className="next-event">
            <h3>Next offers</h3>
            <h4>New year`s day</h4>
            <h4>Christmas holiday</h4>

          </div>
          
        </div>

        
      </div>
    </header>

    

    </>
  )
}

export default Head