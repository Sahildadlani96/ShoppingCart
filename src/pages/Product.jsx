// pages/Products.js
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "../redux/slice";
import { fetchProducts } from "../redux/productSlice";
import './Product.css';
import { Button } from "bootstrap";

const products = [
  { id: 1, name: "Shoes", price: 2000, desc: "Running shoes" },
//   { id: 2, name: "Watch", price: 1500, desc: "Stylish watch" },
];

export default function Products() {

    const dispatch = useDispatch();

    useEffect(() => {

        console.log("---",{} + {})

        dispatch(fetchProducts())

    },[])

    const productSelector = useSelector((state) => state.products.items);
    const cartSelector = useSelector((state) => state.cart.items);

    console.log("productSelector",cartSelector);

  return (
    <div style={{display: "ruby"}}>
      { productSelector.length && productSelector.map((items) => (
        <div key={items.id}> 
        
          <img className="product-image" src={items.thumbnail} />
          <div className="content">
            <div className="title">{items.title}</div>
            <div className="brand">{items.brand}</div>
            <div className="price">{items.price}</div>

            {
              cartSelector.find(cartItem => cartItem.id === items.id) ?
              <button onClick={() => dispatch(removeItem(items))} variant="danger" className="remove-btn">Remove from Cart</button>
              :
              <button onClick={() => dispatch(addItem(items))} variant="primary">Add to Cart</button>
            }
          </div>
        
        </div>
      ))}
    </div>
  );
}

