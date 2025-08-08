import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import { FaBackward } from 'react-icons/fa';
import { Link } from 'react-router-dom';


const Publications = () => {

  useEffect(() => {
      AOS.init({
        duration: 1000,
      });
    }, []);


  return (
    <div>

      <div
  className="hero min-h-[500px] w-screen relative left-1/2 right-1/2 ml-[-50vw] mr-[-50vw]"
  style={{
    backgroundImage:
      `url("/pexels-rdne-5637594.jpg")`,
  }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="1500" className="max-w-7xl text-black bg-cyan-200 p-20 rounded-tr-4xl broder-tr-4xl border-cyan-800 border-l-12 border-b-12 shadow-2xl top-90 absolute">
      <h1 className="mb-5 text-5xl font-bold">Publications</h1>
      <p data-aos="fade-up"
     data-aos-anchor-placement="bottom-bottom" className="mb-5">
        "Explore a curated collection of impactful research and peer-reviewed publications driving innovation and advancing scientific knowledge."
      </p>
      <Link to={'/'}><button className="btn bg-cyan-800 text-white hover:bg-green-600"><FaBackward />Home</button></Link>
    </div>
  </div>
</div>

   {/* publications */}
   <div className="mt-80">



    <div>
      <h3 className="text-3xl font-bold">Journal Articles (33)</h3>
    </div>
    <div  className="overflow-x-auto mt-10 shadow-2xl">
  <table className="table-auto border border-gray-300 w-full text-left text-sm md:text-base ">
    <thead className="bg-gray-200">
      <tr>
        <th className="px-4 py-2 border">Year</th>
        <th className="px-4 py-2 border">Authors</th>
        <th className="px-4 py-2 border">Title</th>
        <th className="px-4 py-2 border">Journal</th>
        <th className="px-4 py-2 border">Volume / Pages</th>
        <th className="px-4 py-2 border">Indexed</th>
        <th className="px-4 py-2 border">DOI</th>
      </tr>
    </thead>
    <tbody>
      <tr className="hover:bg-gray-100">
        <td className="px-4 py-2 border">2025</td>
        <td className="px-4 py-2 border">
          Md. Najmul Hossain, Md. Rakibul Islam, SK. Tamanna Kamal, Atia Kaniz,<br />
          Shaikh Enayet Ullah, and Tetsuya Shimamura
        </td>
        <td className="px-4 py-2 border">
          “Integrated WHT-and DFT-based Multiuser Massive MIMO System for Secure RIS-enabled mmWave Communications.”
        </td>
        <td className="px-4 py-2 border">IEEE Access</td>
        <td className="px-4 py-2 border">Vol. 13, pp. 111037–111055</td>
        <td className="px-4 py-2 border">SCIE Indexed</td>
        <td className="px-4 py-2 border text-blue-600 underline">
          <a href="https://doi.org/10.1109/ACCESS.2025.3583557" target="_blank" rel="noopener noreferrer">
            View DOI
          </a>
        </td>
      </tr>

      {/* 2 */}

      <tr className="hover:bg-gray-100">
        <td className="px-4 py-2 border">2025</td>
        <td className="px-4 py-2 border">
         Md. Najmul Hossain, Atia Kaniz, SK. Tamanna Kamal, Shaikh Enayet Ullah,
        and Tetsuya Shimamura
        </td>
        <td className="px-4 py-2 border">
          a. “Multiuser FDSS-based DCT-Spread Massive MIMO
OFDM System for Secure RIS-assisted UAV-enabled Networks.”
        </td>
        <td className="px-4 py-2 border">IEEE Access</td>
        <td className="px-4 py-2 border">Vol. 13, No. xx, pp. 35254-35269</td>
        <td className="px-4 py-2 border">SCIE Indexed</td>
        <td className="px-4 py-2 border text-blue-600 underline">
          <a href=" https://doi.org/10.1109/ACCESS.2025.3544477
" target="_blank" rel="noopener noreferrer">
            View DOI
          </a>
        </td>
      </tr>

      {/* 3 */}


      <tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2025</td>
  <td className="px-4 py-2 border">
    Md. Najmul Hossain, Kottakkaran Sooppy Nisar, Tetsuya Shimamura, Md. Rakibul Islam, SK. Tamanna Kamal, Shaikh Enayet Ullah
  </td>
  <td className="px-4 py-2 border">
    “Transceiver Design of a Secure Multiuser FDSS-based DFT-Spread OFDM System for RIS- and UAV-assisted THz Communications.”
  </td>
  <td className="px-4 py-2 border">IEEE Open Journal of the Communications Society</td>
  <td className="px-4 py-2 border">Vol. 06, No. xx, pp. 708–726</td>
  <td className="px-4 py-2 border">Scopus Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a
      href="https://doi.org/10.1109/OJCOMS.2025.3526889"
      target="_blank"
      rel="noopener noreferrer"
    >
      View DOI
    </a>
  </td>
</tr>

{/* 4 */}

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2025</td>
  <td className="px-4 py-2 border">
    Md. Najmul Hossain, Tetsuya Shimamura, SK. Tamanna Kamal, Md Abdur Rahim, Md Shahajan Ali, Shaikh Enayet Ullah
  </td>
  <td className="px-4 py-2 border">
    “Waveform Design and Nonlinear Sensitivity Analysis of WR-OCDM System for B5G Wireless Communications.”
  </td>
  <td className="px-4 py-2 border">Multidisciplinary Science Journal</td>
  <td className="px-4 py-2 border">Vol. 7, No. 5, pp. xxx–xxx</td>
  <td className="px-4 py-2 border">Scopus Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a
      href="https://doi.org/10.31893/multiscience.2025206"
      target="_blank"
      rel="noopener noreferrer"
    >
      View DOI
    </a>
  </td>
</tr>

{/* 5 */}

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2025</td>
  <td className="px-4 py-2 border">
    SK Tamanna Kamal, Fowzia Jabin, Shaikh Enayet Ullah, Umme Salma Jahan, Md. Najmul Hossain, Md Abdur Rahim, Fahmid Al Farid, Sarina Mansor
  </td>
  <td className="px-4 py-2 border">
    “Performance Analysis of Multiuser mmWave DCT-Spread CP-Less OFDM Communication System.”
  </td>
  <td className="px-4 py-2 border">Multidisciplinary Science Journal</td>
  <td className="px-4 py-2 border">Vol. 7, No. 3, pp. xxx–xxx</td>
  <td className="px-4 py-2 border">Scopus Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a
      href="https://doi.org/10.31893/multiscience.2025135"
      target="_blank"
      rel="noopener noreferrer"
    >
      View DOI
    </a>
  </td>
</tr>
      {/* 6 */}

      <tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2024</td>
  <td className="px-4 py-2 border">
    Md. Najmul Hossain, SK. Tamanna Kamal, Jinia Rahman, Shaikh Enayet Ullah, Tetsuya Shimamura
  </td>
  <td className="px-4 py-2 border">
    “Transceiver Design for MIMO ZP-OTFS-SCMA System with Physical Layer Security.”
  </td>
  <td className="px-4 py-2 border">Journal of Communications</td>
  <td className="px-4 py-2 border">Vol. 19, No. 10, pp. 485-497</td>
  <td className="px-4 py-2 border">Scopus Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.12720/jcm.19.10.485-497" target="_blank" rel="noopener noreferrer">
      View DOI
    </a>
  </td>
</tr>
      {/* 7 */}
     <tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2024</td>
  <td className="px-4 py-2 border">
    Md. Najmul Hossain, Radd Raad, Kottakkaran Sooppy Nisar, Shaikh Enayet Ullah, Fowzia Jabin, SK. Tamanna Kamal, Tetsuya Shimamura, Faisel Tubbal, and Suhila Abulgasem
  </td>
  <td className="px-4 py-2 border">
    “Design and implementation of secure CP-less multiuser OCDM transceiver for 6G wireless communication networks.”
  </td>
  <td className="px-4 py-2 border">IEEE Access</td>
  <td className="px-4 py-2 border">Vol. 12, No. xx, pp. 79276-79296</td>
  <td className="px-4 py-2 border">SCIE Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.1109/ACCESS.2024.3409473" target="_blank" rel="noopener noreferrer">
      View DOI
    </a>
  </td>
</tr>
      {/* 8 */}
     <tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2024</td>
  <td className="px-4 py-2 border">
    Tahmid Hasan, Md. Abdur Rahim, Jungpil Shin, Satoshi Nishimura, and Md. Najmul Hossain
  </td>
  <td className="px-4 py-2 border">
    “Dynamics of Digital Pen-Tablet: Handwriting Analysis for Person Identification Using Machine and Deep Learning Techniques.”
  </td>
  <td className="px-4 py-2 border">IEEE Access</td>
  <td className="px-4 py-2 border">Vol. 12, pp. 8154-8177</td>
  <td className="px-4 py-2 border">SCIE Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.1109/ACCESS.2024.3352070" target="_blank" rel="noopener noreferrer">
      View DOI
    </a>
  </td>
</tr>
      {/* 9 */}
     <tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2024</td>
  <td className="px-4 py-2 border">
    Fahmid Al Farid, Md Abdur Rahim, Arpa Kar Puza, Abu Saleh Musa Miah, Md. Najmul Hossain, Sarina Mansor, Hezerul Abdul Karim, Md. Nur Alam
  </td>
  <td className="px-4 py-2 border">
    “An enhanced hybrid model based on CNN and BiLSTM for identifying individuals via handwriting analysis.”
  </td>
  <td className="px-4 py-2 border">Computer Modeling in Engineering & Sciences</td>
  <td className="px-4 py-2 border">Vol. 140, No. 2, pp. 1689-1710</td>
  <td className="px-4 py-2 border">SCI Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.32604/cmes.2024.048714" target="_blank" rel="noopener noreferrer">
      View DOI
    </a>
  </td>
</tr>
      {/* 10 */}
      <tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2024</td>
  <td className="px-4 py-2 border">
    Liton Chandra Paul, Sayed Shifat Ahmed, Tithi Rani, Md Ashraful Haque, Tushar Kanti Roy, Md. Najmul Hossain, and Md Azad Hossain
  </td>
  <td className="px-4 py-2 border">
    “A smart medicine reminder kit with mobile phone calls and some health monitoring features for senior citizens.”
  </td>
  <td className="px-4 py-2 border">Heliyon</td>
  <td className="px-4 py-2 border">Vol. 10, No. 4, pp. 1-12</td>
  <td className="px-4 py-2 border">SCIE Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.1016/j.heliyon.2024.e26308" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2024</td>
  <td className="px-4 py-2 border">
    Md Abdur Rahim, Jungpil Shin, Md. Abul Hashem, Hemel Sharker Akash, Md. Imran Hossain, Md. Najmul Hossain, Abu Saleh Musa Miah
  </td>
  <td className="px-4 py-2 border">
    “Advanced Touchless HCI: A Gesture Recognition-Based Multilingual Virtual Keyboard for Character Input.”
  </td>
  <td className="px-4 py-2 border">Journal of Tianjin University Science and Technology</td>
  <td className="px-4 py-2 border">Vol. 57, No. 11</td>
  <td className="px-4 py-2 border">Scopus Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.5281/zenodo.14039789" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2024</td>
  <td className="px-4 py-2 border">
    M.S. Ali, R. Parvin, M.A.H. Chowdhury, M. Sabah, M. Saiful Islam, M. Hasan, M.S. Islam, A. Adhikary, M.T. Ahmed, M.H.S. Shanto, Md. Najmul Hossain
  </td>
  <td className="px-4 py-2 border">
    “Pressure induced impact on mechanical, electrical, optical, and thermal properties of Li4OX2 (X = Cl, Br and I): DFT study.”
  </td>
  <td className="px-4 py-2 border">Physics Open</td>
  <td className="px-4 py-2 border">Vol. 20, No. xx</td>
  <td className="px-4 py-2 border">Scopus Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.1016/j.physo.2024.100229" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2024</td>
  <td className="px-4 py-2 border">
    Md Arifour Rahman, Md Masudur Rahman, Arifuzzaman Joy, and Md. Najmul Hossain
  </td>
  <td className="px-4 py-2 border">
    “Spectrum estimation for voiced speech using average weighted linear prediction.”
  </td>
  <td className="px-4 py-2 border">World Journal of Advanced Research and Reviews</td>
  <td className="px-4 py-2 border">Vol. 10, No. 2, pp. 317-329</td>
  <td className="px-4 py-2 border">Crossref Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.30574/wjarr.2024.22.2.1569" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>



<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2024</td>
  <td className="px-4 py-2 border">
    Md. Nur Alam, Md. Abdur Rahim, Md. Najmul Hossain, and Cemil Tunc
  </td>
  <td className="px-4 py-2 border">
    “Dynamics of Damped and Undamped Wave Natures of the Fractional Kraenkel-Manna-Merle System in Ferromagnetic Materials.”
  </td>
  <td className="px-4 py-2 border">Journal of Applied and Computational Mechanics</td>
  <td className="px-4 py-2 border">Vol. 10, No. 2, pp. 317-329</td>
  <td className="px-4 py-2 border">Scopus Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.22055/JACM.2023.45064.4307" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2024</td>
  <td className="px-4 py-2 border">
    Md Imran Hossain, Md Abdur Rahim, and Md. Najmul Hossain
  </td>
  <td className="px-4 py-2 border">
    “Single-channel Speech Separation Based on Double-density Dual-tree CWT and SNMF.”
  </td>
  <td className="px-4 py-2 border">Annals of Emerging Technologies in Computing (AETiC)</td>
  <td className="px-4 py-2 border">Vol. 8, No. 1, pp. 1-12</td>
  <td className="px-4 py-2 border">Scopus Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.33166/AETiC.2024.01.001" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2024</td>
  <td className="px-4 py-2 border">
    Md Abdur Rahim, Abu Saleh Musa Miah, Hemel Sharker Akash, Jungpil Shin, Md. Imran Hossain, Md. Najmul Hossain
  </td>
  <td className="px-4 py-2 border">
    “Multi-Modal Hand Gesture Recognition Using a Three-Stream Stacked LSTM Deep Learning Approach.”
  </td>
  <td className="px-4 py-2 border">Multimedia Tools and Applications</td>
  <td className="px-4 py-2 border">Vol. xx, No. xx (Under Review)</td>
  <td className="px-4 py-2 border">Scopus Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.48550/arXiv.2408.08035" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2023</td>
  <td className="px-4 py-2 border">
    Md. Najmul Hossain, Al Amin Islam, Md. Abdur Rahim, Md. Imran Hossain, and Md. Arifour Rahman
  </td>
  <td className="px-4 py-2 border">
    “Design and Performance Analysis of Defected Ground Slotted Patch Antenna for Sub-6 GHz 5G Applications.”
  </td>
  <td className="px-4 py-2 border">Journal of Engineering Advancements</td>
  <td className="px-4 py-2 border">Vol. 4, No. 4, pp. 130-140</td>
  <td className="px-4 py-2 border">Scilit Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.38032/jea.2023.04.004" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2023</td>
  <td className="px-4 py-2 border">
    Md. Najmul Hossain, Hasan Al-Mamun, Muhammad Shafiqul Islam, Liton Chandra Paul, Md. Abdur Rahim, Md. Matiqul Islam, Md. Ashraful Islam, Md. Arifour Rahman
  </td>
  <td className="px-4 py-2 border">
    “Challenges and Possible Solutions of Implementing 5G Mobile Networks in Bangladesh.”
  </td>
  <td className="px-4 py-2 border">Mobile Information Systems</td>
  <td className="px-4 py-2 border">Vol. 2023, Article ID 9586126, 14 pages</td>
  <td className="px-4 py-2 border">Scopus Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.1155/2023/9586126" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2023</td>
  <td className="px-4 py-2 border">
    Liton Chandra Paul, Akash Majumder, Tithi Rani, Md. Najmul Hossain, Md. Abdur Rahim, Jungpil Shin, and Keun Soo Yun
  </td>
  <td className="px-4 py-2 border">
    “Design and Analysis of a UWB Slotted Vivaldi Antenna for Microwave Imaging Applications.”
  </td>
  <td className="px-4 py-2 border">IEIE Transactions on Smart Processing & Computing</td>
  <td className="px-4 py-2 border">Vol. 12, No. 4, pp. 350-357</td>
  <td className="px-4 py-2 border">Scopus Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.5573/IEIESPC.2023.12.4.350" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2023</td>
  <td className="px-4 py-2 border">
    Liton Chandra Paul, Sarker Saleh Ahmed Ankan, Tithi Rani, Muharrem Karaaslan, Md. Najmul Hossain, Ahmed Jamal Abdullah Al-Gburi, Himel Kumar Saha, and Fatih Özkan Alkurt
  </td>
  <td className="px-4 py-2 border">
    “A wideband highly efficient omnidirectional compact antenna for WiMAX/lower 5G communications.”
  </td>
  <td className="px-4 py-2 border">International Journal of RF and Microwave Computer-Aided Engineering</td>
  <td className="px-4 py-2 border">Vol. 2023, Article ID 7237444, 10 pages</td>
  <td className="px-4 py-2 border">Scopus Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.1155/2023/7237444" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2023</td>
  <td className="px-4 py-2 border">
    Md. Najmul Hossain, Al Amin Islam, Jungpil Shin, Md. Abdur Rahim, and Md. Humaun Kabir
  </td>
  <td className="px-4 py-2 border">
    “Performance Evaluation of Slotted Star-Shaped Dual-band Patch Antenna for Satellite Communication and 5G Services.”
  </td>
  <td className="px-4 py-2 border">International Journal of Wireless and Microwave Technologies (IJWMT)</td>
  <td className="px-4 py-2 border">Vol. 13, No. 3, pp. 49-63</td>
  <td className="px-4 py-2 border">CNKI Scholar Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.5815/ijwmt.2023.03.05" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2023</td>
  <td className="px-4 py-2 border">
    Md Abdur Rahim, Md Alfaz Hossain, Md Najmul Hossain, Jungpil Shin, and Keun Soo Yun
  </td>
  <td className="px-4 py-2 border">
    “Stacked ensemble-based type-2 diabetes prediction using machine learning techniques.”
  </td>
  <td className="px-4 py-2 border">Annals of Emerging Technologies in Computing (AETiC)</td>
  <td className="px-4 py-2 border">Vol. 7, No. 1, pp. 30-39</td>
  <td className="px-4 py-2 border">Scopus Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.33166/AETiC.2023.01.003" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2022</td>
  <td className="px-4 py-2 border">
    Md. Najmul Hossain
  </td>
  <td className="px-4 py-2 border">
    “Performance Evaluation of MIMO DFT-Spread WR-OFDM System for Spectrum Efficiency and Power Efficiency.”
  </td>
  <td className="px-4 py-2 border">Journal of Information and Telecommunication</td>
  <td className="px-4 py-2 border">Vol. 6, No. 4, pp. 465-481</td>
  <td className="px-4 py-2 border">Scopus Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.1080/24751839.2022.2066847" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>


<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2022</td>
  <td className="px-4 py-2 border">
    Md. Najmul Hossain, Liton Chandra Paul, Md. Abdur Rahim, and Jungpil Shin
  </td>
  <td className="px-4 py-2 border">
    “Multiband Slotted Crescent-shaped Patch Antenna for K-band Satellite and mmWave Communications.”
  </td>
  <td className="px-4 py-2 border">IEIE Transactions on Smart Processing & Computing</td>
  <td className="px-4 py-2 border">Vol. 11, No. 3, pp. 213-221</td>
  <td className="px-4 py-2 border">Scopus Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.5573/IEIESPC.2022.11.3.213" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2021</td>
  <td className="px-4 py-2 border">
    Md. Najmul Hossain, and Heung-Gyoon Ryu
  </td>
  <td className="px-4 py-2 border">
    “Advanced OTFS Communication System with Compact Spectrum and Power Efficiency Improvement.”
  </td>
  <td className="px-4 py-2 border">International Journal of Communication Systems</td>
  <td className="px-4 py-2 border">Vol. 34, No. 16</td>
  <td className="px-4 py-2 border">SCIE Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.1002/dac.4959" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2020</td>
  <td className="px-4 py-2 border">
    Md. Najmul Hossain, Yosuke Sugiura, Tetsuya Shimamura, and Heung-Gyoon Ryu
  </td>
  <td className="px-4 py-2 border">
    “DFT-Spread OTFS Communication System with the Reductions of PAPR and Nonlinear Degradation.”
  </td>
  <td className="px-4 py-2 border">Wireless Personal Communications</td>
  <td className="px-4 py-2 border">Vol. 115, No. 3, pp. 2211-2228</td>
  <td className="px-4 py-2 border">SCIE Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.1007/s11277-020-07678-4" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2019</td>
  <td className="px-4 py-2 border">
    Md. Najmul Hossain, Tetsuya Shimamura, and Heung-Gyoon Ryu
  </td>
  <td className="px-4 py-2 border">
    “Nonlinear Characteristics of DFT-Spread WR-OFDM System for Spectrum-efficient Communications.”
  </td>
  <td className="px-4 py-2 border">IEIE Transactions on Smart Processing & Computing</td>
  <td className="px-4 py-2 border">Vol. 8, No. 6, pp. 490-498</td>
  <td className="px-4 py-2 border">Scopus Indexed</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.5573/IEIESPC.2019.8.6.490" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2014</td>
  <td className="px-4 py-2 border">
    Iffat Ara, Md. Najmul Hossain, and SM Yahea Mahbub
  </td>
  <td className="px-4 py-2 border">
    “Baseline Drift Removal and De-Noising of the ECG Signal using Wavelet Transform.”
  </td>
  <td className="px-4 py-2 border">International Journal of Computer Applications</td>
  <td className="px-4 py-2 border">Vol. 95, No. 16, pp. 15-17</td>
  <td className="px-4 py-2 border">-</td>
  <td className="px-4 py-2 border text-blue-600 underline">
    <a href="https://doi.org/10.5120/16678-6783" target="_blank" rel="noopener noreferrer">View DOI</a>
  </td>
</tr>


<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2014</td>
  <td className="px-4 py-2 border">
    Iffat Ara, Md. Najmul Hossain, and Md. Abdur Rahim
  </td>
  <td className="px-4 py-2 border">
    “ECG Signal Analysis using Wavelet Transform.”
  </td>
  <td className="px-4 py-2 border">International Journal of Scientific & Engineering Research</td>
  <td className="px-4 py-2 border">Vol. 5, No. 5, pp. 1509-1515</td>
  <td className="px-4 py-2 border">-</td>
  <td className="px-4 py-2 border">-</td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2013</td>
  <td className="px-4 py-2 border">
    Md. Rashedul Islam, Md. Babul Islam, Md. Firoz Ahmed, Md. Najmul Hossain, and Md. Abdur Rahim
  </td>
  <td className="px-4 py-2 border">
    “MEL-LP based Generalized Cepstral Analysis for Noisy Speech Recognition using HMM.”
  </td>
  <td className="px-4 py-2 border">International Journal of Scientific Research and Management (IJSRM)</td>
  <td className="px-4 py-2 border">Vol. 1, No. 9, pp. 466-470</td>
  <td className="px-4 py-2 border">-</td>
  <td className="px-4 py-2 border">-</td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2013</td>
  <td className="px-4 py-2 border">
    Md. Najmul Hossain, Md. Abdur Rahim, and Iffat Ara
  </td>
  <td className="px-4 py-2 border">
    “SIR-based Power Control Algorithms in CDMA Networks.”
  </td>
  <td className="px-4 py-2 border">Global Journal of Computer Science and Technology, Network, Web & Security</td>
  <td className="px-4 py-2 border">Vol. 13, No. 10, pp. 41-45</td>
  <td className="px-4 py-2 border">-</td>
  <td className="px-4 py-2 border">-</td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2013</td>
  <td className="px-4 py-2 border">
    Md. Najmul Hossain, Md. Abdur Rahim, Md. Rashedul Islam, and Md. Shafiul Azam
  </td>
  <td className="px-4 py-2 border">
    “Performance Analysis of Nash and Power Balancing Algorithms for SIR-Based Power Control in CDMA Networks.”
  </td>
  <td className="px-4 py-2 border">International Journal of Scientific & Engineering Research</td>
  <td className="px-4 py-2 border">Vol. 4, No. 5, pp. 2121-2125</td>
  <td className="px-4 py-2 border">-</td>
  <td className="px-4 py-2 border">-</td>
</tr>

<tr className="hover:bg-gray-100">
  <td className="px-4 py-2 border">2013</td>
  <td className="px-4 py-2 border">
    Md. Abdur Rahim, Md. Najmul Hossain, Tanzillah Wahid, and Md. Shafiul Azam
  </td>
  <td className="px-4 py-2 border">
    “Face recognition using local binary patterns (LBP).”
  </td>
  <td className="px-4 py-2 border">Global Journal of Computer Science and Technology, Graphics & Vision</td>
  <td className="px-4 py-2 border">Vol. 13, No. 4, pp. 1-7</td>
  <td className="px-4 py-2 border">-</td>
  <td className="px-4 py-2 border">-</td>
</tr>




    </tbody>
  </table>
</div>

   </div>

   {/* international-Conference */}


   <div className="my-20">
    <h3 className="text-3xl font-bold my-12">International Conferences (10)</h3>

<div class="overflow-x-auto shadow-2xl">
  <table class="min-w-full border text-sm text-left">
    <thead class="bg-gray-100">
      <tr>
        <th class="border px-4 py-2">Year</th>
        <th class="border px-4 py-2">Authors</th>
        <th class="border px-4 py-2">Title</th>
        <th class="border px-4 py-2">Conference</th>
        <th class="border px-4 py-2">Pages</th>
        <th class="border px-4 py-2">Publisher</th>
        <th class="border px-4 py-2">Status</th>
        <th class="border px-4 py-2">DOI</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border px-4 py-2">2025</td>
        <td class="border px-4 py-2">
          Md. Rifat Hossen, Khairul Azmi Abu Bakar, Mohammad Kamrul Hasan, Md. Uzzal Mia, Md. Najmul Hossain, Md. Sarwar Hosain
        </td>
        <td class="border px-4 py-2">
          Enhancing Robustness and Accuracy of Bone-Conducted Speech Emotion Recognition via Transformer Models
        </td>
        <td class="border px-4 py-2">
          10th International Conference on Electrical Engineering and Informatics (ICEEI)
        </td>
        <td class="border px-4 py-2">pp. xx-yy</td>
        <td class="border px-4 py-2">IEEE</td>
        <td class="border px-4 py-2">Accepted</td>
      </tr>

      <tr>
  <td class="border px-4 py-2">2024</td>
  <td class="border px-4 py-2">
    Md. Shariful Islam, Md Abdur Rahim, Nitun Kumar Podder, Md. Najmul Hossain, and Md. Imran Hossain
  </td>
  <td class="border px-4 py-2">
    “Prediction of Irregular Bangladesh-EU Migration Trends Using Machine Learning Techniques.”
  </td>
  <td class="border px-4 py-2">
    2024 IEEE International Conference on Advancement in Electrical and Electronic Engineering (ICAEEE)
  </td>
  <td class="border px-4 py-2">01–06</td>
  <td class="border px-4 py-2">IEEE</td>
  <td class="border px-4 py-2">Indexed</td>
  <td class="border px-4 py-2">
    <a href="http://doi.org/10.1109/ICAEEE62219.2024.10561697" target="_blank" class="text-blue-600 underline">
      DOI
    </a>
  </td>
</tr>

<tr>
  <td class="border px-4 py-2">2023</td>
  <td class="border px-4 py-2">
    Md. Najmul Hossain, Md. Aheteshamul Haque Nayeem, Liton Chandra Paul, and Tetsuya Shimamura
  </td>
  <td class="border px-4 py-2">
    “Waveform Design and Performance Analysis of DFT-Spread WR-OCDM System for PAPR and OOBE Reduction.”
  </td>
  <td class="border px-4 py-2">
    2023 IEEE International Conference on Telecommunications and Photonics (ICTP)
  </td>
  <td class="border px-4 py-2">01–05</td>
  <td class="border px-4 py-2">IEEE</td>
  <td class="border px-4 py-2">Indexed</td>
  <td class="border px-4 py-2">
    <a href="https://doi.org/10.1109/ICTP60248.2023.10490647" target="_blank" class="text-blue-600 underline">
      DOI
    </a>
  </td>
</tr>

<tr>
  <td class="border px-4 py-2">2022</td>
  <td class="border px-4 py-2">
    Md. Matiqul Islam, Md. Ashraful Islam, and Md. Najmul Hossain
  </td>
  <td class="border px-4 py-2">
    “Channel Estimation and Signal Detection in OFDM system using Deep Learning and its performance on Digital Modulation.”
  </td>
  <td class="border px-4 py-2">
    International Conference on Physics-2022, Atomic Energy Centre, Dhaka, Bangladesh
  </td>
  <td class="border px-4 py-2">N/A</td>
  <td class="border px-4 py-2">N/A</td>
  <td class="border px-4 py-2">Not Indexed</td>
  <td class="border px-4 py-2">
    <a href="https://bdphso.org/wp-content/uploads/2023/08/Full-Abstracts-7Book-International-Conference-on-Physics-2022.pdf" target="_blank" class="text-blue-600 underline">
      Link
    </a>
  </td>
</tr>

<tr class="border">
  <td class="border px-4 py-2">2022</td>
  <td class="border px-4 py-2">
    Md. Ashraful Islam, Md. Matiqul Islam, Md. Firoz Ahmed, Md. Najmul Hossain, and Md. Hasnat Kabir
  </td>
  <td class="border px-4 py-2">
    Validate the Improvement of Footprint of the Female Connector on PCB Surface by Using HFSS
  </td>
  <td class="border px-4 py-2">
    International Conference on Physics-2022, Atomic Energy Centre, Dhaka, Bangladesh, 19-21 May 2022
  </td>
  <td class="border px-4 py-2">-</td>


  <td class="border px-4 py-2">-</td>
  <td class="border px-4 py-2">Available</td>
   <td class="border px-4 py-2">
    <a href="https://bdphso.org/wp-content/uploads/2023/08/Full-Abstracts-Book-International-Conference-on-Physics-2022.pdf" target="_blank" class="text-blue-600 underline">Link</a>
  </td>
</tr>

<tr class="border">
  <td class="border px-4 py-2">2021</td>
  <td class="border px-4 py-2">
    Sajeeb Chandra Das, Liton Chandra Paul, Md. Najmul Hossain, Md. Zulfiker Mahmud, and Rezaul Azim
  </td>
  <td class="border px-4 py-2">
    A Dual Band Miniaturized Spiral-shaped Patch Antenna for 5G and WiFi-5/6 Applications
  </td>
  <td class="border px-4 py-2">
    2021 IEEE International Conference on Signal Processing, Information, Communication and Systems (SPICSCON)
  </td>
  <td class="border px-4 py-2">87-90</td>
   <td class="border px-4 py-2">IEEE</td>
  <td class="border px-4 py-2">Published</td>


  <td class="border px-4 py-2">
    <a href="https://doi.org/10.1109/SPICSCON54707.2021.9885246" target="_blank" class="text-blue-600 underline">DOI</a>
  </td>
</tr>

<tr class="border">
  <td class="border px-4 py-2">2021</td>
  <td class="border px-4 py-2">
    Md. Moklesur Rahman, Heung-Gyoon Ryu, and Md. Najmul Hossain
  </td>
  <td class="border px-4 py-2">
    Ultra-Wideband Slotted Patch Antenna for mm-Wave Wireless & Ku-band Satellite System
  </td>
  <td class="border px-4 py-2">
    2021 18th International Conference on Electrical Engineering/Electronics, Computer, Telecommunications and Information Technology (ECTI-CON)
  </td>
  <td class="border px-4 py-2">491-494</td>
<td class="border px-4 py-2">IEEE</td>
  <td class="border px-4 py-2">Published</td>


  <td class="border px-4 py-2">
    <a href="https://doi.org/10.1109/ECTI-CON51831.2021.9454901" target="_blank" class="text-blue-600 underline">DOI</a>
  </td>
</tr>

<tr class="border">
  <td class="border px-4 py-2">2021</td>
  <td class="border px-4 py-2">Toufiq Aziz, Tarek Mahmud Faisal, Heung-Gyoon Ryu, and Md. Najmul Hossain</td>
  <td class="border px-4 py-2">Vehicle Speed Control and Security System</td>
  <td class="border px-4 py-2">International Conference on Electronics, Information, and Communication (ICEIC)</td>
  <td class="border px-4 py-2">1–4</td>
  <td class="border px-4 py-2">IEEE</td>
  <td class="border px-4 py-2">Published</td>
  <td class="border px-4 py-2">
    <a href="https://doi.org/10.1109/ICEIC51217.2021.9369808" target="_blank" class="text-blue-600 underline">DOI</a>
  </td>
</tr>

<tr class="border">
  <td class="border px-4 py-2">2020</td>
  <td class="border px-4 py-2">Md. Najmul Hossain, Yosuke Sugiura, Tetsuya Shimamura, and Heung-Gyoon Ryu</td>
  <td class="border px-4 py-2">Waveform Design of Low Complexity WR-OTFS System for the OOB Power Reduction</td>
  <td class="border px-4 py-2">IEEE Wireless Communications and Networking Conference Workshops (WCNCW)</td>
  <td class="border px-4 py-2">1–5</td>
  <td class="border px-4 py-2">IEEE</td>
  <td class="border px-4 py-2">Published</td>
  <td class="border px-4 py-2">
    <a href="https://doi.org/10.1109/WCNCW48565.2020.9124756" target="_blank" class="text-blue-600 underline">DOI</a>
  </td>
</tr>

<tr class="border">
  <td class="border px-4 py-2">2018</td>
  <td class="border px-4 py-2">Md. Najmul Hossain, Tetsuya Shimamura, Dayoung Kim, and Heung-Gyoon Ryu</td>
  <td class="border px-4 py-2">Waveform Design of DFT-Spread WR-OFDM System for the OOB and PAPR Reduction</td>
  <td class="border px-4 py-2">International Conference on Information and Communication Technology Convergence (ICTC)</td>
  <td class="border px-4 py-2">792–796</td>
  <td class="border px-4 py-2">IEEE</td>
  <td class="border px-4 py-2">Published</td>
  <td class="border px-4 py-2">
    <a href="https://doi.org/10.1109/ICTC.2018.8539398" target="_blank" class="text-blue-600 underline">DOI</a>
  </td>
</tr>



    </tbody>
  </table>
</div>




   </div>



    </div>
  );
};

export default Publications;
