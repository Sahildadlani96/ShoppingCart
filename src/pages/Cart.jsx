import { useDispatch, useSelector } from "react-redux";
import './Cart.css';
import { clearAllItem, removeItem } from "../redux/slice";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Cart = () => {

        const dispatch = useDispatch();

        const cartSelector = useSelector((state) => state.cart.items);

        const [cartItems, setCartItems] = useState(cartSelector);

        const navigate = useNavigate();

        useEffect(() => {
            setCartItems(cartSelector);
        },[cartSelector])

        const checkout = () => {
            localStorage.clear();
            dispatch(clearAllItem());
                alert("Checkout successful!");
                navigate("/");

        }

        const manageQuantity = (id, productQuantity) => {

            let quantity = parseInt(productQuantity) > 0 ? parseInt(productQuantity) : 1;

            const tempItems = cartItems.map( (item) => {

                return item.id === id ?
                {...item,quantity}:
                {...item}

            })
            setCartItems(tempItems);
        }


    return (
        <>
        
            <h1>Cart Items</h1>

            { cartItems.length && cartItems.map((items) => (
                    <div className="cart-item-container" key={items.id}> 
                    
                      <img className="product-image" src={items.thumbnail} />

                      <div className="content">
                        <div className="title">{items.title}</div>
                        <div className="brand">{items.brand}</div>
                      </div>

                      <div>
                        <input type="number" onChange={(event) => manageQuantity(items.id, event.target.value)} min={1} defaultValue={1} className="quantity-input" />
                      </div>

                      <div>
                        <div className="price">${ (items.quantity ? items.price * items.quantity : items.price).toFixed(2)}</div>
                        <button variant="danger" className="remove-btn" onClick={() => dispatch(removeItem(items))}>
                          Remove from Cart
                        </button>
                      </div>
                    
                    </div>
                  ))}

                  <div className="total-price">
                    Total Price: ${cartItems.reduce((total, item) => total + ( item.quantity ? item.price * item.quantity : item.price), 0).toFixed(2)}
                  </div>

                  <div className="checkout-btn">
                    <button onClick={() => checkout()} variant="success">Proceed to Checkout</button>
                  </div>
        
        </>
    )

}

export default Cart;