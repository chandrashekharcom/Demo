import { useRef, useState } from "react";

function Uncontrolled() {
    const productIdRef = useRef(0);
    const productCodeRef = useRef();
    const productNameRef = useRef("");
    const priceRef = useRef();
    const [errors, seterrors] = useState([]);


    const handleSaveProduct = (e) => {
        e.preventDefault();
        const pid = productIdRef.current.value;
        const pcode = productCodeRef.current.value;
        const pname = productNameRef.current.value;
        const price = priceRef.current.value;   
        console.log(`Product Details: ${pid} ${pcode} ${pname} ${price}`);
    }

    return (<>
        <h2>add product Uncontrolled Component</h2>
        <form  onSubmit={(e)=>handleSaveProduct(e)}>
            <div className="row">
                <div className="col-lg-6">

                   
                        <div className="form-group">
                            <label>Product Id:</label>
                            <input type="text" ref={productIdRef} className="form-control" />
                        </div>

                        <div className="form-group">
                            <label>Product Code:</label>
                            <input type="text" ref={productCodeRef} className="form-control" />
                        </div>

                        <div className="form-group">
                            <label>Product Name:</label>
                            <input type="text" ref={productNameRef} className="form-control" />
                        </div>
                        <div className="form-group">
                            <label>Product Price:</label>
                            <input type="text" ref={priceRef} className="form-control" />
                        </div><br />
                        <input type="submit" className="btn btn-primary" value="Save Product" />
                </div>
            </div>
        </form>
    </>)
}

export default Uncontrolled;