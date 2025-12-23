import React from 'react'
import '../css/Hero.css'
import { CiStar } from "react-icons/ci";


function ProductCard({ item }) {
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={item.image} alt={item.title} />
      </div>
      <div className="product-info">
        <h3 className="product-title">{item.title}</h3>
        <p className="product-description">{item.description.substring(0, 100)}...</p>
        <div className="product-footer">
          <span className="product-price">{item.price} $</span>
          <div className='button-footer'>
            <button className="add-button">Sepete Ekle</button>
            
            <span className='rating'><CiStar style={{fontSize:"1.4rem", color:"gold"}} /></span>
            <div style={{display:"flex",flexDirection:"row", gap:"10px"}}>
            <span>{item.rating.rate}</span>
            {
              item.rating.count < 0 ? (
                <span>Stokta Yok</span>
              ):(
                <span>Stokta Var</span>
              )
            }
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard