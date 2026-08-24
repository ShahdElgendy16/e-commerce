import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Loader from '../Loader/Loader'
import { cartContext } from '../../context/cartContext'
import toast from 'react-hot-toast'
import CategorySlider from "../CategorySlider/CategorySlider"

export default function Products() {
  let { addProductToCart } = useContext(cartContext)

  async function addProductItem(id) {
    let response = await addProductToCart(id)
    if (response.data.status === 'success') {
      toast.success(response.data.message)
    } else {
      toast.error(response.data.message)
    }
  }

  const [isloading, setIsloading] = useState(true)
  const [product, setProduct] = useState([])

  function getProducts() {
    axios
      .get('https://ecommerce.routemisr.com/api/v1/products')
      .then(({ data }) => {
        setIsloading(false)
        setProduct(data.data)
      })
      .catch(() => {
        setIsloading(false)
      })
  }

  useEffect(() => {
    getProducts()
  }, [])

  return (
    <>
      <div className="px-4">
        <CategorySlider />
        <h2 className="text-center fw-bold text-secondary py-4">All Products</h2>
      </div>

      <div className="container">
        {!isloading ? (
          <div className="row">
            {product.map((productinfo) => (
              <div key={productinfo._id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                <div className="card h-100 shadow-sm border-0" style={{ borderRadius: "15px" }}>
                  <Link to={`/productdetails/${productinfo._id}`} className="text-decoration-none text-dark">
                    <img
                      src={productinfo.imageCover}
                      className="card-img-top"
                      alt={productinfo.title}
                      style={{ borderTopLeftRadius: "15px", borderTopRightRadius: "15px", height: '250px', objectFit: 'cover' }}
                    />
                    <div className="card-body">
                      <span className="badge bg-info text-dark mb-2">{productinfo.category.name}</span>
                      <h6 className="card-title fw-bold">{productinfo.title.split(' ').slice(0, 3).join(' ')}</h6>
                      <div className="d-flex justify-content-between align-items-center mt-2">
                        <span className="fw-bold">{productinfo.price} EGP</span>
                        <span className="text-warning">
                          {productinfo.ratingsQuantity} <i className="fa-solid fa-star"></i>
                        </span>
                      </div>
                    </div>
                  </Link>
                  <div className="px-3 pb-3">
                    <button
                      onClick={() => addProductItem(productinfo._id)}
                      className="btn w-100 text-white fw-bold"
                      style={{
                        background: 'linear-gradient(90deg, #FFB6C1, #ADD8E6)',
                        borderRadius: '8px',
                        transition: '0.3s'
                      }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Loader />
        )}
      </div>
    </>
  )
}

