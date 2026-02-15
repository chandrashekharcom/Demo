import { useState } from "react";
import { CategoryList } from "../data/data";
import ProductList  from "./ProductList";

function Search() {
    const [searchText, setSearchText] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [totalCount, setTotalCount] = useState(0);


    const handleTextChange = (e) => {
        setSearchText(e.target.value);
    }

    const handlecategoryChange = (e) => {
        setSelectedCategory(e.target.value);
    }
    const updateTotalCount = (data) => {
        setTotalCount(data)
    }

return (
    <>
        <div className="row">

            <div className="col-lg-6 col-sm-9">
                <h4>Search Products</h4>
                 <label htmlFor="category">Filter:</label>
                <select onChange={(e) => handlecategoryChange(e)} className="form-control">
                   
                    <option value="">--Select Category--</option>
                    {CategoryList.map((cat) => (
                        <option key={cat.categoryId} value={cat.categoryId}>{cat.categoryName}</option>
                    ))}
                </select>
            </div>
            <div className="col-md-4">
                <input type="text" className="form-control" onChange={(e) => handleTextChange(e)} placeholder="Search products..."
                value={searchText} />
            </div>
            <div className="col-md-4">
                <input type="button" className="btn btn-primary" value="Search" />
            </div>
        </div>

        <div class="row">
            <div class="col-md-12">
                <h4>Product List</h4>
                <h5>Total Products: {totalCount}</h5>
                <ProductList searchText={searchText} selectedCat={selectedCategory}
                 onNotify={(e)=>updateTotalCount(e)} />

            </div>
        </div>
    </>
)
}
export default Search;