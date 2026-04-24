import { createAsyncThunk, createSelector, createSlice } from "@reduxjs/toolkit";
import { productsAPI } from "./AxiosComponent";  
import { act } from "react";
import {PRODUCTS_LIMIT , PAGE} from './constants'
import { shallowEqual } from "react-redux";


export const fetchProductsDefault = createAsyncThunk('products/fetchProductsDefault' , async(_,{rejectWithValue})  =>{
    try{
        const response = await productsAPI.getAll() 

        return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message || error.message);
    }
})


export const fetchProductsSearch = createAsyncThunk('products/fetchProductsSearch' , async({search='' , limit = PRODUCTS_LIMIT , page = PAGE} , {rejectWithValue}) =>{
    try{
        const skip = (page - 1) * limit;
        if(search.trim()){
            
            const response = await productsAPI.search(search , {
                limit, 
                skip, 
                });
            return response.data;
        }

        return { products: [], total: 0, skip: 0, limit: 0 };

    }
    catch(error){
        return rejectWithValue(error.response?.data?.message || error.message)
    }
})

export const fetchByCategory = createAsyncThunk('products/fetchByCategory' , async({category } , {rejectWithValue}) =>{
    try{
        if(category && category.trim()){
            
            const response = await productsAPI.category(category);
            return response.data;
        }

        return { products: [], total: 0, skip: 0, limit: 0 };
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message || error.message)
    }
})

const productSlice = createSlice({
    name: 'products',
    initialState:{
        defaultData:[],
        searchData:[],
        categoryData:[],
        loadingDefault:false,
        loadingSearch:false,
        loadingCategory:false,
        error:null,
        search: '',
        total: 0,
        skip: 0,      
        limit: PRODUCTS_LIMIT,       
        currentPage: PAGE,

        filters:{
            sortBy: 'default',
            
        }
    },
    reducers:{
        setSearch:(state , action) =>{
            state.search = action.payload;
        },
        setCurrentPage: (state , action) =>{
            state.currentPage = action.payload;
        },
        clearError: (state , action) =>{
            state.error = null;
        },
        setSortBy: (state, action) => {
            state.filters.sortBy = action.payload;
        },
        setSortOrder: (state, action) => {
            state.filters.sortOrder = action.payload;
        },
        
    },
    extraReducers: (builder) =>{
        
        builder

        // ------- Search Fetch ------- //

        .addCase(fetchProductsSearch.pending , (state) =>{
            state.loadingSearch = true;
            state.error = null;   
        })
        .addCase(fetchProductsSearch.fulfilled , (state , action) =>{
            state.loadingSearch = false;
            state.searchData = action.payload.products;
            state.total = action.payload.total;
            state.skip = action.payload.skip;    // From API
            state.limit = action.payload.limit;  // From API
            state.currentPage = action.meta.arg.page ;
        })
        .addCase(fetchProductsSearch.rejected , (state , action) => {
            state.loadingSearch = false;
            state.error = action.payload;
        })

        // ------- Deafault Fetch ------- //

        .addCase(fetchProductsDefault.pending , (state) =>{
            state.loadingDefault = true;
            state.error = null;
        })
        .addCase(fetchProductsDefault.fulfilled , (state , action) =>{
            state.loadingDefault = false;
            state.defaultData = action.payload.products;
        })
        .addCase(fetchProductsDefault.rejected , (state , action) => {
            state.loadingDefault = false;
            state.error = action.payload;
            
        })

        // ------- category fetch ------- //

        .addCase(fetchByCategory.pending , (state) =>{
            state.loadingCategory = true;
            state.error = null;
        })
        .addCase(fetchByCategory.fulfilled , (state , action) =>{
            state.loadingCategory = false;
            state.categoryData = action.payload.products;

        })
        .addCase(fetchByCategory.rejected , (state , action) =>{
            state.loadingCategory = false;
            state.error = action.payload;
        })
        
    },
    
})



export const selectProductsDefault = (state) => state.products.defaultData;
export const selectProductsSearch = (state) => state.products.searchData;
export const selectProductsCategory = (state) => state.products.categoryData;


export const selectLoadingDeafult = (state) => state.products.loadingDefault;
export const selectLoadingSearch = (state) => state.products.loadingSearch;
export const selectLoadingCategory = (state) => state.products.loadingCategory;
export const selectError = (state) => state.products.error;


export const selectTotal = (state) => state.products.total;
export const selectSkip = (state) => state.products.skip;    
export const selectLimit = (state) => state.products.limit;  
export const selectCurrentPage = (state) => state.products.currentPage;


export const selectFilters = (state) => state.products.filters;
export const selectSortBy = (state) => state.products.filters.sortBy;


export const totalPagefun = createSelector(
    [selectTotal , selectLimit] ,
    (total , limit) => Math.ceil(total/limit) || 1
);

export const selectHasMore = createSelector(
    [selectTotal , selectSkip , selectLimit],
    (total , skip , limit) => skip + limit < total
);

export const selectFilteredProducts = createSelector(
    [selectProductsSearch , selectFilters] ,
    (searchData , filters) =>{
        if(!searchData || searchData.length === 0) return [];

        let newProducts = [...searchData];

        switch(filters.sortBy){
            case 'price-asc':
                newProducts.sort((a,b) =>
                    a.price - b.price);
            break;

            case 'price-desc':
                newProducts.sort((a,b) =>
                    b.price - a.price);
            break;

            case 'rate':
                newProducts.sort((a,b) =>
                b.rating - a.rating);
            break;

            case 'default':
                return searchData
            break;

        }

        

        return newProducts;

    }

    
)


export const Basic_ProductData = (product) =>({
    id: product.id,
    price: product.price,
    rate : product.rating.toFixed(1),
    image : product.images[1] || product.thumbnail,
    title : product.title, 
    category: product.category, 
    availabilityStatus: product.availabilityStatus,
    dimensions: product.dimensions,
    discountPercentage: product.discountPercentage.toFixed(0),
    returnPolicy: product.returnPolicy,
    reviews: product.reviews || [],
    images: product.images.slice(0,3) || [],
    description : product.description,
    discountPercentage : product.discountPercentage,
})

 
export const ProductsDetailsSearch = createSelector(
  [selectFilteredProducts],
  (filteredData) => {
    if (!filteredData || filteredData.length === 0) return []; 
    return filteredData.map(Basic_ProductData);
  }
);

export const ProductsDetailsDefault = createSelector(
    [selectProductsDefault] ,
    (defaultData) =>{
        if(!defaultData || defaultData.length === 0) return [];
        return defaultData.slice(0 ,10).map(Basic_ProductData);
    }
)

export const ProductsByCategory = createSelector(
    [selectProductsCategory] , 
    (categoryData) =>{
        if(!categoryData || categoryData.length === 0) return [];
        return categoryData.map(Basic_ProductData);
    },
    {
        memoizeOptions: {
            resultEqualityCheck: shallowEqual
        }
    }
)



export const {setSearch , setCurrentPage , clearError , setSortBy} = productSlice.actions;

export default productSlice.reducer;