import {useState,useEffect} from "react";
export function useProductData(id)
{
    const [product,setProduct]=useState(null);
    const[related,setRelated]=useState([]);
    const [loading,setLoading]=useState(true);
    useEffect(()=>{
        if(!id)
            return;
        setLoading(true);
         fetch(`https://dummyjson.com/products/${id}`)
        .then((res)=>res.json())
        .then((data)=>{setProduct(data);
            return fetch(`https://dummyjson.com/products/category/${data.category}?limit=10`)})
                .then((res)=>res.json())
                .then((resData)=>{
                    setRelated(resData.products.filter((p)=>p.id!==Number(id)));
                    setLoading(false);
                    }).catch((err)=>console.log("error fetching products",err))
                    window.scrollTo({top:0,behavior:"instant"});
        },[id]);
        return {product,related,loading};
            }
    
