import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './component/Layout/Layout'
import Products from './component/Products/Products'
import Login from './component/Login/Login'
import Register from './component/Register/Register'
import Brands from './component/Brands/Brands'
import Carts from './component/Carts/Carts'
import Notfound from './component/Notfound/Notfound'
import CounterContextProvider from './context/Countercontext'
import UsercontextProvider from './context/Usercontext'
import ProtectedRoutes from './component/ProtectedRoutes/ProtectedRoutes'
import ProductDetails from './component/ProductDetails/ProductDetails'
import CartContextProvider from './context/cartContext'
import { Toaster } from 'react-hot-toast'
import Checkout from './component/Checkout/Checkout'
import Allorders from './component/Allorders/Allorders'
let routers=createBrowserRouter([
  {path:'' ,element:<Layout/>,children:[
    {index:true ,element:<ProtectedRoutes><Products/></ProtectedRoutes>},
    {path:'login',element:<Login/>},
    {path:'register',element:<Register/>},
    {path:'brands',element:<ProtectedRoutes><Brands/></ProtectedRoutes>},
    {path:'carts',element:<ProtectedRoutes><Carts/></ProtectedRoutes>},
    {path:'productdetails/:id' ,element:<ProtectedRoutes><ProductDetails/></ProtectedRoutes>},
    {path:'checkout/:cartId', element:<ProtectedRoutes><Checkout/></ProtectedRoutes>},
    {path:'allorders',element:<ProtectedRoutes><Allorders/></ProtectedRoutes>},
    {path:'*',element:<Notfound/>}
  ]}
], { basename: import.meta.env.BASE_URL })
function App() {
  return (
    <>
    <CartContextProvider>
      <UsercontextProvider>
        <CounterContextProvider>
          <RouterProvider router={routers}/>
          <Toaster/>
        </CounterContextProvider>
      </UsercontextProvider>
    </CartContextProvider>
    </>
  )
}

export default App
