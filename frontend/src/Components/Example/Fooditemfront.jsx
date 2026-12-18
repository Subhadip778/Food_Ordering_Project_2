import React from 'react'

const Fooditemfront = ({ item, price }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" , borderRadius: "5px", textAlign: "center", width: "200px"}}>
      <h2>{item}</h2>
      <h2>{price}</h2>            
      <button style={{backgroundColor:"green",cursor:"pointer"}}>Add to Cart</button>
    </div>
  )
}

export default Fooditemfront
