import Section from "../components/Section";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

const Work = () => {

   useEffect(() => {
    AOS.init({
      duration: 1000,
    });
  }, []);
  return (
    <div>



      <div
  className="hero min-h-screen w-screen relative left-1/2 right-1/2 ml-[-50vw] mr-[-50vw] "
  style={{
    backgroundImage:
      `url("/pexels-goumbik-590016.jpg")`,
  }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="1500" className="max-w-md ">
      <h1 className="mb-5 text-5xl font-bold">Work</h1>
      <p className="mb-5">
        Curriculum development and course instruction in core Electrical and Electronic Engineering subjects including Digital Communication, Wireless Networks, and Embedded Systems.
      </p>

    </div>
  </div>
</div>

    <div>
      <div data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="1000" className="max-w-7xl mx-auto p-8  bg-cyan-100 rounded-4xl lg:px-20 overlay lg:py-10 absolute shadow-2xl top-180 right-1  mb-20 lg:top-200 lg:left-0 ">
        <h2 className="text-3xl font-bold mb-6">My Work</h2>
        <p className="text-lg text-gray-700 mb-4">
          I have been actively involved in various projects and research initiatives that contribute to the field of Electrical and Electronic Engineering. Here are some highlights:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Development of advanced communication systems.</li>
          <li>Research in wireless network optimization.</li>
          <li>Embedded systems design and implementation.</li>
        </ul>
      </div>
    </div>

    <Section></Section>



    </div>
  );
};

export default Work;
