import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Hero from "./components/sections/Hero";
import Categories from "./components/sections/Categories";
import FeaturedProducts from "./components/sections/FeaturedProducts";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import OfferBanner from "./components/sections/OfferBanner";
import Testimonials from "./components/sections/Testimonials";
import Newsletter from "./components/sections/Newsletter";

import ProductDetails from "./components/shop/ProductDetails";
import Wishlist from "./components/shop/Wishlist";
import Cart from "./components/shop/Cart";
import Checkout from "./components/shop/Checkout";

import Shop from "./pages/Shop";
import Collections from "./pages/Collections";
import NewArrivals from "./pages/NewArrivals";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <WhyChooseUs />
      <OfferBanner />
      <Testimonials />
      <Newsletter />
    </>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/shop" element={<Shop />} />
  <Route path="/collections" element={<Collections />} />
  <Route path="/new-arrivals" element={<NewArrivals />} />
  <Route path="/about" element={<About />} />
  <Route path="/contact" element={<Contact />} />
  <Route path="/login" element={<Login />} />
  <Route path="/wishlist" element={<Wishlist />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/checkout" element={<Checkout />} />
  <Route path="/product/:id" element={<ProductDetails />} />
  <Route path="*" element={<NotFound />} />
</Routes>

      <Footer />
    </>
  );
}