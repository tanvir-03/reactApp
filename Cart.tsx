import React from 'react'

interface Props{
    carItem: string[];
    onClear: () => void;
}

const Cart = ({carItem, onClear}: Props) => {
  return (
    <>
    <div>Items in the cart are:</div>
    <ul>
        {carItem.map(item =>
            <li key = {item}> {item} </li>
        )}
    </ul>
    <button onClick={onClear}>Clear Cart</button>
    </>
  )
}

export default Cart