
import './App.css';
import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Cart from './Pages/Cart';
import LoginSignUp from './Pages/LoginSignUp';
import Footer from './Components/Footer/Footer';
import Shop from './Pages/Shop';
import Product from './Pages/Product';
import About from './Pages/About';
import Contact from './Pages/Contact';
import TribalArt from './Pages/TribalArt';
import StateArtDetail from './Pages/StateArtDetail';
import ScrollWidget from './Components/ScrollWidget/ScrollWidget';
import ScrollToTop from './Components/ScrollToTop/ScrollToTop';
import { AuthProvider } from './Context/AuthContext';
import { CartProvider } from './Context/CartContext';
import AdminRoute from './Components/AdminRoute/AdminRoute';
import AdminDashboard from './Pages/Admin/AdminDashboard';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div>
          <BrowserRouter>
            <ScrollToTop />
            <Navbar />
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/Home' element={<Home />} />
              <Route path='/About' element={<About />} />
              <Route path='/Shop' element={<Shop />} />
              <Route path='/product/:id' element={<Product />} />
              <Route path='/Contact' element={<Contact />} />
              <Route path='/Cart' element={<Cart />} />
              <Route path='/Login' element={<LoginSignUp />} />
              <Route path='/Art of India' element={<TribalArt />} />
              <Route path='/tribal-arts' element={<TribalArt />} />
              <Route path='/art/:stateId' element={<StateArtDetail />} />
              
              <Route path="" element={<AdminRoute />}>
                <Route path="/admin" element={<AdminDashboard />} />
              </Route>
            </Routes>
            <Footer />
            <ScrollWidget />
          </BrowserRouter>
        </div>
      </CartProvider>
    </AuthProvider>
  );
}
export default App;
