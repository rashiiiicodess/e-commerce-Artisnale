import { useContext,useEffect,useState,createContext } from "react";
const orderContext=createContext();
export  function OrderProvider({children})
{
    const[order,setorder]=useState(()=>{
    const savedOrder=localStorage.getItem("order-save")
    return savedOrder?JSON.parse(savedOrder):[];
    })
    useEffect(() => {
    localStorage.setItem("order-save", JSON.stringify(order));
  }, [order]);
    const addOrder=(newOrder)=>{
        setorder((prev)=>[newOrder,...prev]);

    }
    const hasPurchased=(productId)=>{
        return order.some((o)=>o.items.some(item=>productId==item.id))
    }
    return(
        <orderContext.Provider value={{order,hasPurchased,addOrder}}>
            {children}
        </orderContext.Provider>
    )
}
export const useOrders = () => useContext(orderContext);