// onChange = event handler used primarly with form elements
//         ex.<input>,<textarea>,<select>,<radio>
//         Triggers a function every time the value of input changes

import PropTypes from 'prop-types';
import React,{useState} from 'react';

function MyComponent() {
  // React 19 no longer runs propTypes automatically for function components.
  //PropTypes.checkPropTypes(myComponent.propTypes, props, 'prop', 'MyComponent');

  const [name,setName] = useState('Guest')
  const [quantity,setQuantity] = useState(0)
  const [comment ,setComemnt] = useState("")
  const [payment ,setPayment] = useState("")
  const [shipping ,setShipping] = useState("")

  function handleNameChanege(e) {
    setName(e.target.value)
  }

  function handleQuantityChanege(e) {
    setQuantity(e.target.value)
  }

  function handleCommentChanege(e) {
    setComemnt(e.target.value)
  }

  function handlePaymentChanege(e) {
    setPayment(e.target.value)
  }

  function handleShippingChanege(e) {
    setShipping(e.target.value)
  }


  return (
    <div>
      <input value={name} onChange={handleNameChanege} />
      <p>Name: {name}</p>

      <input type="number" value={quantity} onChange={handleQuantityChanege} />
      <p>Quantity: {quantity}</p>

      <textarea value={comment} onChange={handleCommentChanege} placeholder=' Additional instractions' />
      <p>Comment: {comment.toLocaleUpperCase()}</p>

      <select value={payment} onChange={handlePaymentChanege} >
        <option value="">Select an option</option>
        <option value="VISA">VISA </option>
        <option value="MASTERCARD">MASTER CARD</option>
        <option value="GIFTCARD">GIFT CARD</option>
      </select>
      <p>Payment: {payment.toLocaleUpperCase()}</p>

      <label htmlFor="P">
        <input name='P' type="radio" value="Pick up"  checked={shipping === "Pick up" }onChange={handleShippingChanege}/>
        Pick Up
      </label>

      <label htmlFor="">
        <input type="radio" value="Delivery"  checked={shipping === "Delivery" }onChange={handleShippingChanege}/>
        Delivery
        </label>
      
      <p>Shipping: {shipping}</p>

    </div>
  );
}

// myComponent.propTypes = {
 
//     };
export default MyComponent;