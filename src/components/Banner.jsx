



import Lottie from "lottie-react";
import animationData from "../assets/Wave Loop.json";
import { Link } from "react-router-dom";
import { FaOrcid } from "react-icons/fa";

const Banner = () => {
  return (
    <section className="">

      {/* ✅ Background Lottie Animation */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <Lottie animationData={animationData} loop={true} />
      </div>

      {/* ✅ Foreground Text Content Only */}

         <div className="relative z-10 text-center max-w-4xl mt-40 mx-auto space-y-6">
        <h1 className="text-3xl md:text-5xl font-bold text-black leading-tight drop-shadow ">
          D. Md. Najmul Hossain <span><Link to={"https://orcid.org/0000-0002-2528-9168"}><button className=" text-lime-600  text-5xl"> <FaOrcid /></button></Link></span>
        </h1>



        <p className="text-xl md:text-2xl font-semibold text-gray-800">
          Assosiate Professor,
          <br />
          <span className="text-purple-700">
            Department of Electrical, Electronic & Communication Engineering (EECE)
          </span> <br />
          <span> Pabna University of Science Technology </span>
        </p>

        <p className="text-base md:text-lg text-gray-600 italic">
          Inspiring the next generation of engineers through innovative research and meaningful education.
        </p>
      </div>


      {/* Decorative Blur Elements */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-300 rounded-full opacity-20 blur-2xl z-0"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-indigo-500 rounded-full opacity-10 blur-3xl z-0"></div>
    </section>
  );
};

export default Banner;


