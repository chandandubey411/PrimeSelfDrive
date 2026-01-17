import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

// Pages (abhi placeholder, baad me proper banenge)
import Home from "./pages/Home";
import OurCars from "./pages/OurCars";
import About from "./pages/About";
import Reviews from "./pages/Reviews";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import BookingForm from "./pages/BookingForm";

function App() {
  return (
    <Router>
      {/* Navbar is fixed, so padding is required */}
      <div className="pt-28 bg-slate-50 min-h-screen">
        <Navbar />

        <Routes>
          <Route path="/" element={<><Home /><OurCars /></>} />
          <Route path="/cars" element={<OurCars />} />
          <Route path="/about" element={<About />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book/:id" element={<BookingForm />} />
        </Routes>
        <Footer/>
      </div>
    </Router>
  );
}

export default App;
