
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';
import './App.css';
import Home from './Pages/Home';
import Login from './Pages/Login';
import Register from './Pages/Register';
import About from './Pages/About';
import Howworks from './Pages/Howworks';
import Shop from './Pages/Shop';
import Order from './Pages/order';

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/Login/About" element={<About />} />
        <Route path="/How_it_works" element={<Howworks />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/Order" element={<Order />} />
      </>
    )
  )
  return (
    <>

      <RouterProvider router={router} />
    </>
  )
}

export default App;