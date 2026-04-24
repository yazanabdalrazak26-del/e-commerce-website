import React, { useEffect, useState , useRef  } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useProducts } from './useProducts';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';


import { Swiper , SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';

import { Navigation , Pagination } from 'swiper/modules';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faDollarSign , faStar , faArrowsUpDown  , faArrowsLeftRight , faCube , faCubes , faTag , faCircleUser , faWandMagicSparkles} from '@fortawesome/free-solid-svg-icons'

import Lottie from 'lottie-react';
import addToCartAnime from '/public/icons/addToCart.json';

import Head from './Head';

function ProductsInfo() {
    //
    const {category} = useParams();

    const [isAdded , setIsAdded] = useState(false);
    const lottieRef = useRef(null);

    const location = useLocation();
    const navigate = useNavigate();

    const[selectedProduct , setSelectProduct] = useState(null);
    const[imageLoaded , setImageLoaded] = useState({});
    const[name , setName] = useState();

    const {
        loadCategoryProducts,
        addToCartfun,

        cartItems,
        loadingCategory,
        error,
        CategoryProduct,
        

    } = useProducts();


    useEffect(() =>{
        loadCategoryProducts({category: category})
        
    } , [category ,loadCategoryProducts])

    

    useEffect(() =>{
        if (location.state?.product) {
            setSelectProduct(location.state.product)
            setName(location.state.product.title)
        }
        else if(!loadingCategory){
            
            setSelectProduct(CategoryProduct[0])
            
            
        }
        
    } , [location.state , loadingCategory])

    

    const handleProductClick = (product) =>{
        if (selectedProduct?.id !== product.id) {
            setImageLoaded({});
        }
        setSelectProduct(product);

        navigate(`/ProductsInfo/${category}`, { 
            state: { product: product },
            replace: true 
        });

        
    }

    
    

    const handleImageLoaded = (imageType) =>{
        setImageLoaded(prev => ({... prev , [imageType] : true}));
    }

    const allImageLoaded = imageLoaded.main && (selectedProduct.images?.every((_,index) => imageLoaded[`secondary-${index}`]) ?? true);


    const handleClick = () => {
    if (!isAdded) {
      setIsAdded(true);
      
      if (lottieRef.current) {
        lottieRef.current.play();
        
        
        setTimeout(() => {
          setIsAdded(false);
          if (lottieRef.current) {
            lottieRef.current.stop();
          }
        }, 2000);
      }
      
      // Your actual add to cart logic here
      console.log('Product added to cart!');

      addToCartfun(selectedProduct);
    }
  };

  return (
    <>
    <Head/>
        <div className="products-info-page">
            
            {!loadingCategory ? (
            <>
                <div className="selected-product-section">

                {selectedProduct ? (
                    <div className="selected-product">
                        <div className="images-Box">
                            
                            
                                <div className="mainImage">
                                    
                                    <div className="icon">
                                        
                                            <div 
                                              className={`addToCart ${isAdded ? 'isAdded' : ''}`} 
                                              onClick={handleClick}
                                              data-tooltip-id="cart-tooltip"
                                              data-tooltip-content="Added to cart 🛒"
                                              data-tooltip-place="top"
                                              style={{ 
                                                width: 60, 
                                                height: 60, 
                                                cursor: isAdded ? 'default' : 'pointer',
                                                
                                              }}
                                            >
                                              <Lottie
                                                lottieRef={lottieRef}
                                                animationData={addToCartAnime}
                                                autoplay={false}
                                                loop={false}
                                              />
                                                <Tooltip 
                                                  id="cart-tooltip"
                                                  className="custom-tooltip"
                                                  isOpen={isAdded}
                                                  variant="success"
                                                  offset={10}
                                                />
                                            </div>

                                       </div>
                                    {!imageLoaded.main && (
                                        
                                        <div className="image-skeleton">
                                            <div className="mainImage-loading"></div>
                                        </div>
                                        
                                    )}
                                    <div className={imageLoaded.main ? 'loaded' : 'loadingImage'}>
                                       
  
                                        <img src={selectedProduct.image} alt={selectedProduct.title} onLoad={() => handleImageLoaded('main')} />
                                    </div>
                                    
                                </div>

                                <div className="secoderyImages">
                                        {selectedProduct.images?.map((item, index) => (
                                            <div key={index} className="secondary-image-container">
                                                {!imageLoaded[`secondary-${index}`] && (
                                                    <div className="image-skeleton small">
                                                        <div className="loadingSecondaryImage"></div>
                                                    </div>
                                                )}
                                                
                                                <img src={item} key={index} alt={`${selectedProduct.title} ${index}`} onLoad={() => handleImageLoaded(`secondary-${index}`)} className={imageLoaded[`secondary-${index}`] ? 'loadedImage' : 'loadingImageImage'}/>
                                            </div>
                                        
                                    ))}

                                </div>
                                
                        
                            


                            
                        </div>
                        
                        <div className="product-details">
                            
                            {!allImageLoaded ? (
                            <div className="content-skeleton">
                                <div className="skeleton-line title">
                                    
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                </div>
                                <div className="skeleton-line price">
                                    <div className="skeleton-box"></div>
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                </div>
                                <div className="skeleton-line rating">
                                    <div className="skeleton-box"></div>
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                </div>
                                <div className="skeleton-line description">
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                    <div className="skeleton-text"></div>
                                </div>
                                
                            </div>
                        ) : (
                            <>
                            <div className="mainInfo-Box">
                                <h1 className='product-name'>{selectedProduct.title}</h1>
                                <p className='description-element'>{selectedProduct.description}</p>
                                <div className='text-element'>
                                    <div className="price-element"><FontAwesomeIcon className='dollarIcon' icon={faDollarSign} />{selectedProduct.price}$ </div>
                                    <p className='rate-element'>{selectedProduct.rate.replace(/\.0$/ , '')}/5<FontAwesomeIcon className='starIcon' icon={faStar} /></p>
                                </div>
                                
                                
                            </div>
                        

                            <div className="dimensions-card">
                                <h4>dimensions<FontAwesomeIcon icon={faCube} className='cubeIcon' /></h4>
                                <div className="size-box">
                                    <p><FontAwesomeIcon className='arrowIcons' icon={faArrowsLeftRight} />{selectedProduct.dimensions.width}</p>
                                    <p><FontAwesomeIcon className='arrowIcons' icon={faArrowsUpDown} />{selectedProduct.dimensions.height}</p>
                                </div>
                                
                                
                            </div>
                            
                            <div className="otherInfo-Box">
                                <p className='availabilityStatus-element'><FontAwesomeIcon className='CubesIcon' icon={faCubes} />{selectedProduct.availabilityStatus}</p>
                                <p className='returnPolicy-element'>{selectedProduct.returnPolicy}</p>
                                <p className='discountPercentage-element'><FontAwesomeIcon className='TagsIcon' icon={faTag} />{selectedProduct.discountPercentage.toFixed(1)}% off</p>
                            </div>

                            <div className="comments-Box">
                                <ul className='comments-reviews'>
                                    
                                {selectedProduct.reviews.map((item , index)=>(
                                    <li key={index} className='reviews'>
                                        
                                        <div className="userInfo">
                                            <h4 className='userName-element'><FontAwesomeIcon className='UserIcon' icon={faCircleUser} />{item.reviewerName}</h4>
                                            <h5 className='userEmail-element'>{item.reviewerEmail}</h5>
                                            <p className='userRate-element'>{item.rating}/5<FontAwesomeIcon className='starIcon' icon={faStar}/></p>
                                        </div>
                                            
                                            
                                            <p className='userComment-element'>{item.comment}</p>
                                        
                                    </li>
                                ))}
                                
                                </ul>
                            </div>
                            </>
                        ) }

                            
                            
                            

                            
                            
                        </div>
                    </div>
                ) : (
                    <div>Select a product to view details</div>
                )}
            </div>

            
            <div className="category-products-section">
                <h3>You may also like <FontAwesomeIcon className='wandMagicIcon' icon={faWandMagicSparkles} /></h3>
                <Swiper className="products-grid"  modules={[Navigation, Pagination]}
                    spaceBetween={25}
                    slidesPerView={4}
                    navigation={true}
                    pagination={{ clickable: true }}
                    breakpoints={{
                      
                      320: { slidesPerView: 1 },
                      768: { slidesPerView: 2 },
                      1024: { slidesPerView: 3 },
                      1200: { slidesPerView: 4 }
                    
                    }}
                   
                    loop={true}>
                    {!loadingCategory ? CategoryProduct.map(item => (
                        <SwiperSlide 
                            key={item.id} 
                            className={`product-card ${selectedProduct?.id === item.id ? 'active' : ''}`}
                            onClick={() => handleProductClick(item)}
                        >
                            <div className="productSlected-image">
                                <img src={item.image} alt={item.title} />
                            </div>
                            <h3>{item.title}</h3>

                            <div className="rate-card">
                                <p>{item.price}$</p>
                                <span>{item.rate.replace(/\.0$/ , '')}/5<FontAwesomeIcon className='StarIcon' icon={faStar} /></span>
                            </div>

                            
                            
                            
                        </SwiperSlide>
                    )) : (
                        
                        <div className="skeleton-productGrid2">
                            <div className="skeleton-productCard2">
                                <div className="skeleton-productSlectedImage2"></div>
                                <div className="skeleton-rateCard2">
                                    <div className="skeleton-line2"></div>
                                    <div className="skeleton-line2"></div>
                                    <div className="skeleton-line2"></div>
                                    <div className="skeleton-line2"></div>
                                </div>
                            </div>

                            <div className="skeleton-productCard2">
                                <div className="skeleton-productSlectedImage2"></div>
                                <div className="skeleton-rateCard2">
                                    <div className="skeleton-line2"></div>
                                    <div className="skeleton-line2"></div>
                                    <div className="skeleton-line2"></div>
                                    <div className="skeleton-line2"></div>
                                </div>
                            </div>

                            <div className="skeleton-productCard2">
                                <div className="skeleton-productSlectedImage2"></div>
                                <div className="skeleton-rateCard2">
                                    <div className="skeleton-line2"></div>
                                    <div className="skeleton-line2"></div>
                                    <div className="skeleton-line2"></div>
                                    <div className="skeleton-line2"></div>
                                </div>
                            </div>

                            <div className="skeleton-productCard2">
                                <div className="skeleton-productSlectedImage2"></div>
                                <div className="skeleton-rateCard2">
                                    <div className="skeleton-line2"></div>
                                    <div className="skeleton-line2"></div>
                                    <div className="skeleton-line2"></div>
                                    <div className="skeleton-line2"></div>
                                </div>
                            </div>
                        </div>
                            
                        
                        
                    )}
                </Swiper>
            </div>
        </>
            ) : (
            <div> loading ...</div>)}

                
            
        </div>
        </>
    );
}

export default ProductsInfo