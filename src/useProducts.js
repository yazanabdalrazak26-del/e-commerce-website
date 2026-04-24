import { useCallback, useEffect } from 'react'
import { useDispatch , useSelector } from 'react-redux'
import {PRODUCTS_LIMIT , PAGE} from './constants'
import{
    fetchProductsDefault,
    fetchProductsSearch,
    fetchByCategory,
    selectLoadingDeafult,
    selectLoadingSearch,
    selectError,
    selectLimit,
    selectSkip,
    selectTotal,
    setSearch,
    setSortBy, 
    
    selectCurrentPage,
    selectHasMore,
    setCurrentPage,
    selectLoadingCategory,
    clearError,
    totalPagefun,
    ProductsDetailsDefault,
    ProductsDetailsSearch,
    selectProductsCategory,
    ProductsByCategory,
    selectFilters,
    selectSortBy,
    
} from './FetchComponent';

import{
    selectCartItem,
    addToCart,
    removeFromCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    getAllQuantity,
} from './CartSlicer'

export const useProducts = () =>{
    const dispatch = useDispatch();

    const defaultProducts = useSelector(ProductsDetailsDefault)
    const searchProductsDetails = useSelector(ProductsDetailsSearch)
    const CategoryProduct = useSelector(ProductsByCategory);
    const hasMore = useSelector(selectHasMore);
    const totalPage = useSelector(totalPagefun);
    const getQuantity = useSelector(getAllQuantity);

    const loadingDeafult = useSelector(selectLoadingDeafult);
    const loadingSearch = useSelector(selectLoadingSearch);
    const loadingCategory = useSelector(selectLoadingCategory);
    const error = useSelector(selectError);
    const currentPage = useSelector(selectCurrentPage);
    const cartItems = useSelector(selectCartItem);
    
    const filters = useSelector(selectFilters);
    const sortBy = useSelector(selectSortBy);
    

    const loadDefaultProducts = useCallback(() =>{
        dispatch(fetchProductsDefault());
    } , [dispatch])

    const searchProducts = useCallback(({search , limit = PRODUCTS_LIMIT , page = PAGE }) =>{
        dispatch(fetchProductsSearch({search , limit , page}));
    } , [dispatch])

    const loadCategoryProducts = useCallback(({category}) =>{
        dispatch(fetchByCategory({category}))
    } , [dispatch])

    const updateSearch = useCallback((searchTerm) =>{
        dispatch(setSearch(searchTerm))
    } , [dispatch])

    const changePage = useCallback((page) => {
        dispatch(setCurrentPage(page))
    } , [dispatch , searchProducts]);

    const setSortByFun = useCallback((sortType) => {
        dispatch(setSortBy(sortType));
    }, [dispatch]);

    const addToCartfun = useCallback((product) => {
        dispatch(addToCart(product))
    } , [dispatch])

    const removeFromCartFun = useCallback((productId) =>{
        dispatch(removeFromCart(productId));
    } , [dispatch])

    const updateQuantityFun = useCallback((productId , quantity) =>{
        dispatch(updateQuantity(productId , quantity));
    } , [dispatch])

    const increaseQuantityFun = useCallback((productId) =>{
        dispatch(increaseQuantity(productId));
    } , [dispatch])

    const decreaseQuantityFun = useCallback((productId) =>{
        dispatch(decreaseQuantity(productId));
    } , [dispatch]);

    

    

    

    

    return{
         
        loadingDeafult,
        loadingSearch,
        loadingCategory,
        error,
        filters, // ✅ Return filter state
        sortBy,
        cartItems,
        clearCart,
        getQuantity,
        
        currentPage,
        hasMore,
        defaultProducts,
        clearError,
        searchProductsDetails,
        CategoryProduct,
        clearError: () => dispatch(clearError()),
        
        totalPage,
        
        updateQuantityFun,
        increaseQuantityFun,
        decreaseQuantityFun,
        removeFromCartFun,
        addToCartfun,
        loadDefaultProducts,
        loadCategoryProducts,
        searchProducts,
        updateSearch,
        changePage,
        setSortByFun,
        
        
    }
}