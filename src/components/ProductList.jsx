import { use, useEffect,state, useState } from "react";
import { productList } from "../data/data";
import { useNavigate } from "react-router-dom";

function ProductList({ searchText, selectedCat, onNotify }) {

    const [filteredProducts, setFilteredProducts] = useState(productList);

const navigate=useNavigate();


    useEffect(() => {
        let filteredProducts = productList;
        if (selectedCat) {
            filteredProducts = filteredProducts.filter(
                (prod) => prod.categoryId === parseInt(selectedCat)
            );
        } ``
        if (searchText) {
            filteredProducts = filteredProducts.filter(
                (prod) =>
                    prod.productName.toLowerCase().includes(searchText.toLowerCase())
            );
        }
        setFilteredProducts(filteredProducts);
        onNotify(filteredProducts.length);
    }, [searchText, selectedCat]);

    const redirect = (pid) => {
      navigate(`/ProductView/${pid}?city=${"Bangalore"}&country=${"India"}`, { state: { x: 100 } });
    }

    return (
        <>
            <table className="table table-striped table-hover">
                <thead>
                    <tr>
                        <th>Product ID</th>
                        <th>Product Name</th>
                        <th>Product Code</th>
                        <th>Category ID</th>
                        <th>Price</th>
                        <th>View</th>
                    </tr>
                </thead>
                <tbody> 
                    {filteredProducts.map((prod,index) => (
                            <tr key={prod.productId}>
                                <td>{prod.productId}</td>
                                <td>{prod.productName}</td>
                                <td>{prod.productCode}</td>
                                <td>{prod.categoryId}</td>
                                <td>{prod.price}</td>
                                <td>
                                    
                                    { <button className="btn btn-sm btn-primary" onClick={(e)=>redirect(prod.productId)}>View</button>}
                                    </td> 
                            </tr>
                        ))} 
                </tbody>
            </table>
        </>
    )

}

export default ProductList;