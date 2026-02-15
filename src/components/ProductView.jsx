import { useEffect,useState } from "react";
import {useLocation, useParams } from "react-router-dom";
import { productList } from "../data/data";



function ProductView() {

const {id}=useParams();

//const location = useLocation();
const [productinfo,setProductinfo]=useState({});

const location = useLocation();
const queryparams=new URLSearchParams(location.search);
const city=queryparams.get("city");
const country=queryparams.get("country");

const hiddenvalue=location.state?.x || 0;
alert(hiddenvalue);
useEffect(() => {
   const productobj=productList.filter((prod)=>prod.productId===parseInt(id));
   setProductinfo(...productobj);
},[id]);

return (<>  
    <h2>Product Details</h2>
    <div className="card">  
        {productinfo && (
            <>
                <div className="card-header">
                    {productinfo.productName}
                </div>
                <div className="card-body">
                    <p>Price: ${productinfo.price}</p>
                    <p>Description: {productinfo.description}</p>
                </div>
            </>
        )}
<p>Route parameter</p>
{
city && country && (<> <h4>Location Details</h4> <p>City: {city}</p> <p>Country: {country}</p>
</>
)}
    </div>
</>)




}

export default ProductView;