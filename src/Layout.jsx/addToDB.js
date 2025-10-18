import { toast } from "react-toastify";

const getProducts=()=>{
    const storedProductsSTR=localStorage.getItem("wishlist");
    if(storedProductsSTR){
         const storedProducts=JSON.parse(storedProductsSTR);
         return storedProducts;
    }else{
        return [];
    }
}

const addToDB=(id)=>{
    const storedProducts=getProducts();
    if(storedProducts.includes(id)){
       toast.error("You have already added this product to your wishlist");
       return;
    }else{
        storedProducts.push(id);
        const data=JSON.stringify(storedProducts);
        localStorage.setItem("wishlist",data);
         toast.success("Successfully added to your wishlist");
        return;
    }
}

export {addToDB,getProducts};