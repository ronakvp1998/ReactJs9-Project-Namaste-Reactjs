import ItemList from "./ItemList";
import { useSelector } from "react-redux";


const Cart = () => {
        const cartItems = useSelector((store) => store.cart.items);

    return(
        
         <div className="text-center m-4 p-4">
            <h1 className="font-bold text-2xl">Cart</h1>
            <div>
                <ItemList items={cartItems} ></ItemList>
            </div>
        </div>
    )
}

export default Cart