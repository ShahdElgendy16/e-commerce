import axios from "axios";
import { createContext, useEffect, useState } from "react";

// cart-fix v2 (2026-12-20): read the token fresh on every request.
// Previously headers were captured once at module load, before login/register
// saved the token, so cart calls sent token: null and failed silently.
function getHeaders() {
    return { token: localStorage.getItem('user token') };
}

function normalizeError(error) {
    const message =
        error?.response?.data?.message ||
        (error?.response?.status === 401
            ? 'Please log in to use the cart.'
            : 'Something went wrong. Please try again.');
    return { data: { status: 'fail', message } };
}

export const cartContext = createContext();

export default function CartContextProvider(props) {
    let [cartNumber, setCartNumber] = useState(0);

    function syncCartNumber(response) {
        const count = response?.data?.numOfCartItems;
        if (typeof count === 'number') setCartNumber(count);
        return response;
    }

    function addProductToCart(productId) {
        return axios.post('https://ecommerce.routemisr.com/api/v1/cart',
            { productId: productId },
            { headers: getHeaders() }
        ).then(syncCartNumber).catch(normalizeError);
    }

    function getProductToCart() {
        return axios.get('https://ecommerce.routemisr.com/api/v1/cart',
            { headers: getHeaders() }
        ).then(syncCartNumber).catch(normalizeError);
    }

    function updateProductQuantity(productId, count) {
        return axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
            { count },
            { headers: getHeaders() }
        ).then(syncCartNumber).catch(normalizeError);
    }

    function deleteProduct(productId) {
        return axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
            { headers: getHeaders() }
        ).then(syncCartNumber).catch(normalizeError);
    }

    function clearUserCart() {
        return axios.delete('https://ecommerce.routemisr.com/api/v1/cart',
            { headers: getHeaders() }
        ).then((response) => {
            setCartNumber(response?.data?.numOfCartItems ?? 0);
            return response;
        }).catch(normalizeError);
    }

    // Load the real cart count on start / after refresh when logged in.
    useEffect(() => {
        if (localStorage.getItem('user token')) {
            getProductToCart();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <cartContext.Provider value={{ addProductToCart, getProductToCart, updateProductQuantity, deleteProduct, clearUserCart, cartNumber, setCartNumber }}>
            {props.children}
        </cartContext.Provider>
    );
}
