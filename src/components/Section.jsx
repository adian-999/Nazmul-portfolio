import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

const Section = () => {

  useEffect(() => {
  AOS.init({
    duration: 1000, // animation duration in ms
         // animation should happen only once
  });
}, []);
  return (
    <div className="mt-60">

      <div data-aos="flip-left"
     data-aos-easing="ease-out-cubic"
     data-aos-duration="2500" className="grid grid-cols-1 md:grid-cols-2 items-center max-w-6xl mx-auto bg-gradient-to-b from-green-100 to-blue-200 shadow-2xl rounded-3xl p-6 md:p-12 gap-6 my-12">
  <div>
    <img
      className="w-full h-auto max-w-md mx-auto rounded-2xl"
      src="/download (2).jpeg"
      alt="Project"
    />
  </div>

  <div>
    <h3 className="text-2xl md:text-3xl font-bold mb-4">Project Title:</h3>
    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
      Multiuser RIS-assisted UAV-enabled CP-less Orthogonal Delay-Doppler Division Multiplexing System,
      Funded by University Grants Commission of Bangladesh and Pabna University of Science and Technology,
      Pabna-6600, Bangladesh. <span className="font-semibold text-green-800">[Ongoing]</span>
    </p>
  </div>
</div>

{/* work-2 */}

    <div data-aos="flip-left"
     data-aos-easing="ease-in-cubic"
     data-aos-duration="2000" className="grid grid-cols-1 md:grid-cols-2 items-center max-w-6xl mx-auto bg-gradient-to-b from-fuchsia-200 to-blue-200 shadow-2xl rounded-3xl p-6 md:p-12 gap-6 my-12">
  <div>
    <img
      className="w-xs h-auto max-w-md mx-auto rounded-2xl"
      src="/download (3).jpeg"
      alt="Project"
    />
  </div>

  <div>
    <h3 className="text-2xl md:text-3xl font-bold mb-4">Project Title:</h3>
    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
       Design and Performance Evaluation of DFT-Spread WR-OCDM
for Next-Generation Wireless Communication System, Funded by University
Grants Commission of Bangladesh and Pabna University of Science and Technology, Pabna-6600, Bangladesh.
    </p>
  </div>
</div>

{/* work-3 */}

<div data-aos="flip-left"
     data-aos-easing="ease-out-cubic"
     data-aos-duration="2500" className="grid grid-cols-1 md:grid-cols-2 items-center max-w-6xl mx-auto bg-gradient-to-b from-amber-200 to-indigo-300 shadow-2xl rounded-3xl p-6 md:p-12 gap-6 my-12">
  <div>
    <img
      className="w-xs h-auto max-w-md mx-auto rounded-2xl"
      src="/download.png"
      alt="Project"
    />
  </div>

  <div>
    <h3 className="text-2xl md:text-3xl font-bold mb-4">Project Title:</h3>
    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
       Windowing and Restructuring-Orthogonal Chirp Division Multiplexing (WR-OCDM) System for Next-Generation Wireless Communication
Systems, Funded by University Grants Commission of Bangladesh.
    </p>
  </div>
</div>

{/* work-4 */}


<div data-aos="flip-left"
     data-aos-easing="ease-in-cubic"
     data-aos-duration="2000" className="grid grid-cols-1 md:grid-cols-2 items-center max-w-6xl mx-auto bg-gradient-to-b from-purple-300 to-emerald-200 shadow-2xl rounded-3xl p-6 md:p-12 gap-6 my-12">
  <div>
    <img
      className="w-xs h-auto max-w-md mx-auto rounded-2xl"
      src="/download (4).jpeg"
      alt="Project"
    />
  </div>

  <div>
    <h3 className="text-2xl md:text-3xl font-bold mb-4">Project Title:</h3>
    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
       Rectangular Shape Slotted Patch Antenna for the Sub-6 GHz
5G Applications, Funded by University Grants Commission of Bangladesh and
Pabna University of Science and Technology, Pabna-6600, Bangladesh.
    </p>
  </div>
</div>

{/* work-5 */}

<div data-aos="flip-left"
     data-aos-easing="ease-out-cubic"
     data-aos-duration="2000" className="grid grid-cols-1 md:grid-cols-2 items-center max-w-6xl mx-auto bg-gradient-to-b from-purple-300 to-red-200 shadow-2xl rounded-3xl p-6 md:p-12 gap-6 my-12">
  <div>
    <img
      className="w-xs h-auto max-w-md mx-auto rounded-2xl"
      src="/download (5).jpeg"
      alt="Project"
    />
  </div>

  <div>
    <h3 className="text-2xl md:text-3xl font-bold mb-4">Project Title:</h3>
    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
        Deep Learning-based Hand Gestures Recognition for Non-touch
Interface in Industrial Environments, R&D Projects Supported by the Ministry
of Science and Technology, Bangladesh. GRANT NUMBER: SRG-222429
    </p>
  </div>
</div>


{/* work-6 */}



<div data-aos="flip-left"
     data-aos-easing="ease-in-cubic"
     data-aos-duration="2000" className="grid grid-cols-1 md:grid-cols-2 items-center max-w-6xl mx-auto bg-gradient-to-b from-red-200 to-teal-200 shadow-2xl rounded-3xl p-6 md:p-12 gap-6 my-12">
  <div>
    <img
      className="w-xs h-auto max-w-md mx-auto rounded-2xl"
      src="/download (6).jpeg"
      alt="Project"
    />
  </div>

  <div>
    <h3 className="text-2xl md:text-3xl font-bold mb-4">Project Title:</h3>
    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
        Multiband Slotted Crescent-shaped Patch Antenna for K-band
Satellite and mmWave Communications, Funded by University Grants Commission of Bangladesh and Pabna University of Science and Technology, Pabna-6600, Bangladesh.

    </p>
  </div>
</div>



    </div>
  );
};

export default Section;
