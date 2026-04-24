import React from 'react'
import { useEffect, useState , useRef } from 'react'

import { useDispatch , useSelector } from 'react-redux'
import { useProducts } from './useProducts';

import { PRODUCTS_LIMIT , PAGE } from './constants'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSearch, faArrowRight , faArrowLeft , faUser, faHome , faStar } from '@fortawesome/free-solid-svg-icons'
import { setCurrentPage } from './FetchComponent';
import { Link } from 'react-router-dom';


function ProductComponent() {
   
  const{
    loadingSearch,
    error,
    searchProducts,
    updateSearch,
    changePage,
    currentPage,
    totalPage,
    hasMore,
    searchProductsDetails,
    filters,
    setSortByFun,
    sortBy,

  } = useProducts();
  
  

  const[searchValue , setSearchValue] = useState('phone');
  const[value , setValue] = useState('');

  useEffect(() =>{

    
      searchProducts({ search: 'phone' , limit: PRODUCTS_LIMIT, page: PAGE });
      
      console.log('yes')
    
    
  } , [searchProducts , filters , sortBy])
  

    const handleNextPage = () =>{
      
      if(currentPage < totalPage && hasMore){
        {loadingSearch && <div>loading...</div>}
        const nextPage = currentPage + 1;
        
        setCurrentPage(nextPage);
        searchProducts({
          search: searchValue,
          limit: PRODUCTS_LIMIT,
          page: nextPage
        });
      }
  
    }

    const handlePrevPage = () =>{
      
      if(currentPage > 1){
        {loadingSearch && <div>loading...</div>}
        const prevPage = currentPage - 1;

        setCurrentPage(prevPage)
        searchProducts({
          search: searchValue,
          limit: PRODUCTS_LIMIT,
          page: prevPage
        })
      }
    }

  

  useEffect(() =>{
    if(!loadingSearch){
      console.log(searchProductsDetails);
    }
    
  } , [loadingSearch , searchProductsDetails])

  const handleSearch = (e) =>{
    e.preventDefault();
    if (searchValue.trim()) {
    searchProducts({ 
      search: searchValue,
      limit: PRODUCTS_LIMIT, 
      page: 1 
    });
  } else {
    
    console.log('Please enter a search term');
  }
    
  }

  const SkeletonProduct = () => (
  <div className="skeleton-item">
    <div className="skeleton-image"></div>
    <div className="skeleton-text">
      <div className="skeleton-line short"></div>
      <div className="skeleton-line medium"></div>
      <div className="skeleton-line short"></div>
    </div>
  </div>
);


    
      
   

  return (

    <section className="Search-Box">

      <div className="topImage-Box"></div>
      <div className="bottomImage-Box"></div>
      <div className="searchSection">

        <h1>Search Products</h1>

        <div className="top-search-tags">

        
          

          <select
            className='option-box' 
            value={filters.sortBy} 
            onChange={(e) => setSortByFun(e.target.value)}
            >
            <option value="default">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rate">Avg. Customer Review</option>
          </select>

          <form className={`input-Box ${value ? 'has-value' : ''}`} onSubmit={handleSearch}>
            <input type="text" placeholder='search...' onChange={(e) => setSearchValue(e.target.value)}/>
            <button type="submit">
              <FontAwesomeIcon className='search' icon={faSearch} />
            </button>
          </form>
        </div>  

          

        

        <div className="products-Box">
          {loadingSearch? (
            Array.from({length: PRODUCTS_LIMIT}).map((__,index)=>(
              <SkeletonProduct key={index}/>
            ))
          ) : (
            
            searchProductsDetails || error ? searchProductsDetails.map(item=>(
            
              <Link key={item.id} className="item-Box" to={`/ProductsInfo/${item.category}`} state={{ product: item}}>
              <div className="image-Box">
                <img src={item.image} alt=""  />
              </div>

              <div className="text-Box">
                <h4 className='title'>{item.title}</h4>
                <h4 className='rate'><FontAwesomeIcon className='star-icon' icon={faStar} />{item.rate}/5</h4>
              </div>

              <div className="footer-Box">
                <h5>{item.price}$</h5>
              </div>

              
              </Link>
            
          )):(<div>dwa</div>)
          
        ) }
        </div>
          

        <div className="button-Box">
          <button type="button" onClick={handlePrevPage}><FontAwesomeIcon icon={faArrowLeft} /></button>
          <h4>{currentPage}</h4>
          <button type="button" onClick={handleNextPage}><FontAwesomeIcon icon={faArrowRight} /></button>
          
        </div>

      </div>
    </section>
  )
}

export default ProductComponent