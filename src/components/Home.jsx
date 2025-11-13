import { useState } from "react"

import Jewelery from "./Jewelery"
import Electornics from "./Electronics"
import Clothing from "./Clothings"
import AllProducts from "./AllProducts"
import SideComp from "./SideComp"
 

const Home =()=> {
    const [products,setProducts]=useState([])
    const renderProduct=()=> {
        switch (products) {
            case 'electronics':
                return <Electornics/> 
            case 'clothings':
                return <Clothing/>
            case 'jewelery':
                return <Jewelery/>
            default :
            return <AllProducts/>
        }

    }
    return(
        <>
        <hr className='bg-violet-800'/>
        <div className="flex gap-10 ">
             <SideComp setProducts={setProducts}/>
             <div className="mt-3">
                {renderProduct()}
             </div>

        </div>
       
        </>
         
    )
}
export default Home