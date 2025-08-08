import { Link } from "react-router-dom";
import { motion } from "motion/react"
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import Aos from "aos";

const SecPub = () => {
  useEffect(() => {
      Aos.init({
        duration: 1000, // animation duration in ms
             // animation should happen only once
      });
    }, []);
  return (
    <div>

      <div className=" mt-40 md:mt-[300px] mb-20 grid grid-cols-1 md:grid-cols-2 items-center gap-6 ">

      <div data-aos="fade-right"
     data-aos-offset="100"
     data-aos-easing="ease-in-sine">
        <li className="text-2xl font-bold text-pink-900 my-12 ">Publications</li>

        <div>
          <h3 className="text-5xl font-bold">Journer Articles: <span className="text-6xl font-bold text-cyan-800">(33)</span></h3>

          <h3 className="text-5xl font-bold">International Conferences: <span className="text-6xl font-bold text-cyan-800">(10)</span></h3>
        </div>

        <Link data-aos="zoom-in"  to={'/publications'}><button  className="btn my-12 bg-gradient-to-br from-cyan-400 to-green-400 p-6 hover:bg-green-500  hover:text-white">See More</button></Link>
      </div>

      <div>
  <motion.img
    src="/pexels-vicky-2781538.jpg"
    alt=""
    className=" bg-purple-200 rounded-br-4xl rounded-tr-4xl rounded-tl-4xl shadow-sm border-b-12 border-l-12 border-cyan-900"
    animate={{ x: [0, 50, 0] }}
    transition={{
      duration: 4,      // total duration in seconds
      ease: "easeInOut", // easing type
      repeat: Infinity, // repeat forever
    }}
  />
</div>

    </div>

    </div>
  );
};

export default SecPub;
