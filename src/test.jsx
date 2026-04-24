import React, { useEffect } from 'react'

function test() {
  useEffect(() =>{
    const fetchFun = async() =>{
        try{
        const response = await fetch('https://dummyjson.com/products/category/smartphones')
        const data = await response.json();
        console.log(data)
        }catch(e){
            console.error(e.message)
        }
    }
    fetchFun()
  } , [])
}

export default test