import { GiSatelliteCommunication } from "react-icons/gi";
import { NavLink } from "react-router-dom";


const Navbar = () => {
  const links = <>
  <li><NavLink to="/">Home</NavLink></li>
   <li><NavLink to="/work">Work</NavLink></li>
    <li><NavLink to="/publications">Publications</NavLink></li>
    <li><NavLink to="/awards">Awards</NavLink></li>
  </>
  return (
    <div>

      {/*  bg-purple-200 rounded-br-4xl rounded-tr-4xl rounded-tl-4xl shadow-sm border-b-8 border-l-8 border-purple-900 */}



      <div className="navbar ">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {
          links
        }
      </ul>
    </div>
    <a className="btn btn-ghost flex gap-2 text-xl"><GiSatelliteCommunication className="text-3xl font-bold" />D. Md. Najmul Hossain</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
     {links}
    </ul>
  </div>
  {/* <div className="navbar-end">
    <a className="btn">Button</a>
  </div> */}
</div>

    </div>
  );
};

export default Navbar;
