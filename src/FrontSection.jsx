import React, { useCallback, useEffect , useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { useProducts } from './useProducts';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

import { EffectCoverflow, Pagination , Autoplay } from 'swiper/modules';

function FrontSection() {

  const swiperRef = useRef(null);

  const{
    loadingDeafult,
    error,
    defaultProducts,
    clearError,
    loadDefaultProducts,
  } = useProducts();

  

  useEffect(() =>{
    loadDefaultProducts();
  } , [loadDefaultProducts ])

  useEffect(() => {
    if (!loadingDeafult && !error && defaultProducts.length > 0 && swiperRef.current) {
      swiperRef.current.swiper.update();
      swiperRef.current.swiper.slideTo(defaultProducts.length/2);
    }
  }, [loadingDeafult, error, defaultProducts]);

  
  
    

  return (
    <section className='FrontBox'>
        <div className="insideBox">
            {loadingDeafult && (<div className='loading'></div>) }
            {error && (
              <>
                <div>{error}</div>
                <button type="button" onClick={clearError}>🔄</button>
              </>
              )}

              <h2>Most famous products</h2>
              <Swiper 
                ref={swiperRef}
                className="swiper"
                effect={'coverflow'}
                grabCursor={true}
                centeredSlides={true}
                slidesPerView={3}        
                 
                coverflowEffect={{
                    rotate: 0,            
                    stretch: 0,         
                    depth: 150,           
                    modifier: 2,  
                    
                    slideShadows: false,   
                }}
                pagination={{ 
                    clickable: true,
                    dynamicBullets: true 
                }}
                
                modules={[EffectCoverflow , Autoplay]} 
                autoplay={{
                    delay: 3500, 
                    disableOnInteraction: false,
                }}
                loop={true}>

              {!loadingDeafult && !error && defaultProducts &&  defaultProducts.map(item => (
                <SwiperSlide className='slider' key={item.id}>
                  <div className="textBox">
                    <h3>{item.title}</h3>
                    
                  </div>

                  <div className="imageBox">
                    <img src={item.image}/>
                  </div>

                  
                

                </SwiperSlide>
              ))}

              </Swiper>
            
        </div>
        <div className="backImageSection"></div>
    </section>
  )
}

export default FrontSection