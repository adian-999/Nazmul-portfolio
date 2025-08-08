import { Link } from "react-router-dom";
import { motion } from "motion/react"
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import Aos from "aos";

const Sec1 = () => {
   useEffect(() => {
    Aos.init({
      duration: 1000, // animation duration in ms
           // animation should happen only once
    });
  }, []);
  return (
    <div className=" mt-40 md:mt-[450px]  grid grid-cols-1 md:grid-cols-2 items-center gap-6 ">

      <div data-aos="fade-right"
     data-aos-offset="100"
     data-aos-easing="ease-in-sine">
        <li className="text-2xl font-bold text-pink-900 my-12 ">Research</li>
        <p  className="text-gray-700">My research covers a range of areas in wireless communications, signal processing, networking, and antenna technology.</p>

        <Link data-aos="zoom-in"  to={'/work'}><button  className="btn my-12 bg-gradient-to-br from-cyan-400 to-green-400 p-6 hover:bg-green-500  hover:text-white">See More</button></Link>
      </div>

      <div>
  <motion.img
    src="/pexels-cottonbro-8369518.jpg"
    alt=""
    className=" bg-purple-200 rounded-br-4xl rounded-tr-4xl rounded-tl-4xl shadow-sm border-b-12 border-l-12 border-black"
    animate={{ x: [0, 50, 0] }}
    transition={{
      duration: 4,      // total duration in seconds
      ease: "easeInOut", // easing type
      repeat: Infinity, // repeat forever
    }}
  />
</div>

    </div>
  );
};

export default Sec1;
