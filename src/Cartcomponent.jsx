import {useEffect , useState} from 'react'
import { useSelector } from 'react-redux';
import { selectCartItem } from './CartSlicer';
import { useProducts } from './useProducts';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBoxOpen , faX } from '@fortawesome/free-solid-svg-icons'
import 'react-tooltip/dist/react-tooltip.css';
import { Tooltip } from 'react-tooltip';
import Head from './Head';


function Cartcomponent() {
      const cartItems = useSelector(selectCartItem);

      
      const [value1 , setValue] = useState(0);
      const [id , setId] = useState(0);

      const {
            removeFromCartFun,
            updateQuantityFun,
            increaseQuantityFun,
            decreaseQuantityFun,
            clearCart,
            getQuantity
          } = useProducts();

      useEffect(() =>{
        console.log(cartItems)
    } , [cartItems])

    



    


  return (
    <>
    <Head/>
      <section className="Cart-container">
        <div className="cart-Box">
          {!cartItems && (<div>There is someThing wrong , try again😓</div>)}


          {cartItems && cartItems.length === 0 && (
            <div className='empty-items-container'>
              there is no products yet , try add products 😁
            </div>
          )}

          {cartItems && cartItems.length >0 && cartItems.map((item) =>(
            <div className='cart-Items'>
              <button 
                  type="button" 
                  className='Remove-Btn'
                  onClick={() =>removeFromCartFun(item.id)}
                  data-tooltip-id="remove-tooltip"
                  data-tooltip-variant='dark'
                  data-tooltip-content="Click to Remove" 
                  data-tooltip-place="top"
                  >
                    <FontAwesomeIcon className='x-icon' icon={faX} />
              </button>

              <Tooltip 
                  id="remove-tooltip"
                  className="custome-remove-tooltip"
                />
              <h4 className='title-box'>{item.title}</h4>
              <div className="image">
                <img src={item.image} alt="" />
              </div>
              <div className="info-box"
                data-tooltip-id="cart-tooltip"
                data-tooltip-variant='dark'
                data-tooltip-content="Click to change quantity" 
                data-tooltip-place="top"
              >
                  
                  <button type="button" onClick={() => decreaseQuantityFun(item.id)} className="button decreasBtn">-</button>

                    <div className="quantity-icon">
                      <FontAwesomeIcon icon={faBoxOpen} className='box-Icon' /> x{item.quantity}
                    </div>
                  
                  <button type="button" onClick={() => increaseQuantityFun(item.id)} className="button increaseBtn">+</button>
                  

                <Tooltip 
                  id="cart-tooltip"
                  className="custom-tooltip"
                />
                <p className='price-el'>{item.price}$</p>
              </div>

              

            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Cartcomponent