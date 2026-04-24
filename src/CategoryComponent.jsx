import React from 'react'

import { Swiper , SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';

import { Autoplay } from 'swiper/modules';
import { Link } from 'react-router-dom';

import { categories } from './categoriesImage';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

function CategoryComponent() {
    
  return (
    <section className="category-container">
        <h1 className='mainH3'>Categories</h1>

        <div className="Image topImage">

        </div>

        <div className="Image bottomImage">

        </div>

        <Swiper className="category-grid"
                    spaceBetween={20}
                    slidesPerView={4}
                    
                    
                    
                    pagination={{ clickable: true }}
                    breakpoints={{
                      
                      320: { slidesPerView: 1 },
                      768: { slidesPerView: 2 },
                      1024: { slidesPerView: 3 },
                      1200: { slidesPerView: 4 }
                    
                    }}

                    modules={[Autoplay]}

                    autoplay={{
                        delay: 2000,
                        disableOnInteraction: false,
                    }}
  
  

                   
                    loop={true}>

            

                
            {categories.map(item =>(
                <SwiperSlide className="category-box">
                    <Link className="categoryInfo-card" to={`/ProductsInfo/${item.name}`}>
                        <div className="image-box">
                            <img src={item.image} alt="" />
                        </div>
                        
                
                        <div className="name-box">
                            <h3>{item.name}</h3>
                        </div>

                        <div className="arrow-box">
                            <FontAwesomeIcon icon={faArrowRight} />
                        </div>
                    </Link>
                </SwiperSlide>
            ))}
                    

                
                
            

        </Swiper>

    </section>
  )
}

export default CategoryComponent