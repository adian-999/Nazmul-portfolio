

import { motion } from "motion/react"


const Awards = () => {
  return (
    <div className="w-full min-h-screen px-4 py-12 relative">
      <div className="max-w-7xl mx-auto text-center">
        <h3 className="text-4xl font-bold mb-12">Awards</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Left: Images */}
          <div className="space-y-6 realative mb-40 md:mb-0">
            <motion.img
            animate={{ x: [0, 40, 0] }}
    transition={{
      duration: 4,      // total duration in seconds
      ease: "easeInOut", // easing type
      repeat: Infinity, // repeat forever
    }}
              className="w-sm md:w-xl border-l-12 border-r-12 rounded-bl-4xl rounded-tr-4xl object-cover absolute  "

              src="/pexels-rdne-5637594.jpg"
              alt="Award 1"
            />
            <motion.img animate={{ y: [0, 40, 0] }}
    transition={{
      duration: 4,      // total duration in seconds
      ease: "easeInOut", // easing type
      repeat: Infinity, // repeat forever
    }}
              className="w-sm  md:w-xl border-t-12 border-b-12 rounded-br-4xl rounded-tl-4xl object-cover absolute mr-12 mt-50"

              src="/pexels-cottonbro-6565250.jpg"
              alt="Award 2"
            />
          </div>

          {/* Right: Table */}
          <div className="overflow-x-auto mt-96 md:mt-0">
            <table className="table-auto w-full border-collapse border border-gray-300 md:mt-20">
              <thead>
                <tr className="">
                  <th className="border border-gray-300 px-4 py-2">#</th>
                  <th className="border border-gray-300 px-4 py-2">Year</th>
                  <th className="border border-gray-300 px-4 py-2">Title</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2">1</th>
                  <td className="border border-gray-300 px-4 py-2">2007</td>
                  <td className="border border-gray-300 px-4 py-2">
                    Japanese Government (Monbukagakusho) Scholarship awarded by
                    the Ministry of Education, Culture, Sports, Science and
                    Technology (MEXT) for pursuing doctoral degree in Japan
                    (Period: October, 2017 to September, 2020).
                  </td>
                </tr>
                <tr className="hover:bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2">2</th>
                  <td className="border border-gray-300 px-4 py-2">2010</td>
                  <td className="border border-gray-300 px-4 py-2">
                    Received “Gold Medal” from the Honorable Vice-Chancellor of
                    the University of Rajshahi for outstanding academic
                    performance in B.Sc. (Honours) level.
                  </td>
                </tr>
                <tr className="hover:bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2">3</th>
                  <td className="border border-gray-300 px-4 py-2">2008</td>
                  <td className="border border-gray-300 px-4 py-2">
                    Secured 5th Position in M.Sc. (Thesis) Examination Results.
                  </td>
                </tr>
                <tr className="hover:bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2">4</th>
                  <td className="border border-gray-300 px-4 py-2">2004-2007</td>
                  <td className="border border-gray-300 px-4 py-2">
                    Undergraduate scholarship from the University of Rajshahi
                    throughout the four years for excellent academic performance.
                  </td>
                </tr>
                <tr className="hover:bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2">5</th>
                  <td className="border border-gray-300 px-4 py-2">2008</td>
                  <td className="border border-gray-300 px-4 py-2">
                    Secured 5th Position in M.Sc. (Thesis) Examination Results.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Awards;

