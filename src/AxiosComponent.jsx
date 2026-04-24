import axios from "axios";



const api = axios.create({
    baseURL: 'https://dummyjson.com',
    headers:{
        'Content-Type': 'application/json'
    }
})

//'https://dummyjson.com/products/category/smartphones'

export const productsAPI = {
    getAll: () => api.get( '/products'),
    search: (query , params ={}) => api.get(`/products/search` , {params: {q:query , ...params}}),
    category:(params) => api.get(`/products/category/${params}`),
    
}



export default api