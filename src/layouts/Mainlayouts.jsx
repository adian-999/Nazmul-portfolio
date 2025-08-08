import { Outlet } from "react-router-dom";
import Navbar from "../shared/Navbar";
import Footer from "../components/Footer";


const Mainlayouts = () => {
  return (
   <div className="w-full min-h-screen bg-gradient-to-l from-cyan-500 to-yellow-100">
  <div className="max-w-7xl mx-auto px-4">
    <Navbar />
    <Outlet />

  </div>
  <div><Footer></Footer></div>
</div>


  );
};

export default Mainlayouts;
