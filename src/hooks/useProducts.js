import axios from "axios"
import { useEffect, useState } from "react"
import { data } from "react-router"

const useProducts=()=>{
    const[products,setProducts]=useState([])
    const[loading,setLoading]=useState(true)
    const[error,setError]=useState(null)

    useEffect(()=>{
        setLoading(true)
        axios("https://raw.githubusercontent.com/shakilahmedatik/homeDecor/refs/heads/main/public/furnitureData.json").then(data=>setProducts(data.data)).catch(err=>setError(err)).finally(()=>setLoading(false))
    },[])

    return[products,error,loading]
}
export default useProducts;