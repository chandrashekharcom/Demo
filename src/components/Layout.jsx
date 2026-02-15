import {BrowserRouter,Route,Routes} from "react-router-dom";
import Databinding from "./Databinding";
import Search from "./Search";
import { Navbar } from "./Navbar";
import Uncontrolled from "./Uncontrolled";
import ProductView from "./ProductView";
function Layout(){
    return(
        <BrowserRouter>
        <Navbar/>
            <Routes>
               <Route path="/databinding" element={<Databinding/>}/>
               <Route path="/search" element={<Search/>}/>
                <Route path="/uncontrolled" element={<Uncontrolled/>}/>
                <Route path="/ProductView/:id" element={<ProductView/>}/>
            </Routes>
        </BrowserRouter>
    )
}

export default Layout;