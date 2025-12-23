import React, { useEffect } from 'react'
import '../css/Hero.css'
import { useDispatch, useSelector } from 'react-redux'
import { getProducts } from '../redux/productSlice';
import ProductCard from './ProductCard';

function Hero() {

       


    const { items } = useSelector((store) => store.product);

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getProducts())
    }, [])

    return (



        <div className='hero-container'>
            <div style={{ display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
                <div style={{display:"flex", padding:"5px",}}>
                    <input type="checkbox" /> Elektronik
                    <hr />
                    <input type="checkbox" />Erkek Giyim
                    <hr />
                    <input type="checkbox" />Aksesuar
                    <hr />
                    <input type="checkbox" /> Kadın Giyim
                    <div>
                        <input type="text" placeholder='Ara' style={{marginLeft:"10px"}}/>
                    </div>
                </div>
            </div>
            <div className='product-container'>
                {
                    items.map((item) => (
                        <ProductCard key={item.id} item={item} />
                    ))
                }
            </div>

        </div>
    )
}

export default Hero