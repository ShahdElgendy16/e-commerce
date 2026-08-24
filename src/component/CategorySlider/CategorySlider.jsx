import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Slider from 'react-slick';

export default function CategorySlider() {

let settings =
{ dots: true,
    infinite: true,
    speed:300,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
        responsive:
        [ { breakpoint: 1024, settings: { slidesToShow: 4, } },
            { breakpoint: 768, settings: { slidesToShow: 2, } } ] };

let [category, setCategory] = useState([]);

function getCategorys()
    { axios.get('https://ecommerce.routemisr.com/api/v1/categories') 
        .then(({ data }) => { setCategory(data.data); }) 
        .catch(() => {}); }

useEffect(() => { getCategorys(); }, []);

return (
        <div className="category-slider-container pt-5">
        <h1 className='slider-title text-center py-4'>Shop Popular Category</h1>
        <Slider {...settings}> { category.map((img) => ( <div key={img._id} className="slider-card"> 
            <img src={img.image} alt={img.name} className='category-img'/> 
            <p className="category-name mt-2 text-center">{img.name}</p> </div> )) }
            </Slider> </div> ); }



