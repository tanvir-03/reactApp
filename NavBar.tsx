import React from 'react'

interface Props{
    carItemCount: number;
}

const NavBar = ({carItemCount} : Props) => {
  return (
    <div>
        Number of Item in the cart: {carItemCount}
        <hr/>
    </div>
  )
}

export default NavBar