import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { assets, menuLinks } from '../assets/assets';
import { useAppContext } from '../context/AppContext';
import { toast } from 'react-hot-toast';

const Navbar = ({}) => {

  const {setShowLogin , user , Logout, isOwner, axios , setIsOwner } = useAppContext()

  const location = useLocation();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate()

  const changeRole = async () => {
    try{
        const {data} = await axios.post('/api/owner/change-Role')
        if(data.success){
          setIsOwner(true)
          toast.success(data.message)
        }
        else{
          toast.error(data.message)
        }
    }catch(error){
      toast.error(error.message)
    }

  }

  return (
    <div
      className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-200 text-gray-600 relative transition-all ${
        location.pathname === '/' ? 'bg-white' : ''
      }`}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <img src={assets.logo} alt="logo" className="h-8" />
        <span className="font-bold text-lg"></span>
      </Link>

      {/* Toggle Button (Mobile Only) */}
      <button
        onClick={() => setOpen(!open)}
        className="sm:hidden text-xl font-bold"
      >
        
      </button>

      {/* Menu Links and Search Bar */}
      <div
        className={`max-sm:fixed max-sm:h-screen max-sm:w-full max-sm:top-16 max-sm:left-0 max-sm:border-t border-borderColor flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 max-sm:p-4 transition-all duration-300 z-50 ${
          location.pathname === '/' ? 'bg-white' : 'bg-white'
        } ${open ? 'max-sm:translate-x-0' : 'max-sm:-translate-x-full'}`}
      >
        {menuLinks.map((link, index) => (
          <Link
            to={link.path}
            key={index}
            onClick={() => setOpen(false)}
            className="hover:text-blue-500 transition-colors duration-200"
          >
            {link.name}
          </Link>
        ))}

        {/* Search Bar */}
        <div className="hidden lg:flex items-center text-sm gap-2 border border-borderColor rounded-full max-w-56 px-3 py-1.5">
          <input
            type="text"
            className="w-full bg-transparent outline-none placeholder:text-gray-500"
            placeholder="search product"
          />
          <img src={assets.search_icon} alt="search" className="w-4 h-4" />
        </div>

        <div className="flex max-sm:flex-col items-start sm:items-center gap-6"> 
            <button onClick={() => isOwner ?  navigate('/owner') : changeRole()} className="cursor-pointer">{isOwner ? 'Dashboard' : 'List cars'}</button>
            
            <button
                onClick={() =>  {user ? Logout() : setShowLogin(true)}}
                className="cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-lg"
                style={{ backgroundColor: "var(--color-primary)" }}> {user ? 'Logout' : 'Login'} </button>
        </div>
      </div>

      <button className="sm:hidden curser-pointer" aria-label="menu" onClick={() => setOpen(!open)}>
        <img src={open ? assets.close_icon : assets.menu_icon} alt="menu" />
      </button>
    </div>
  );
};

export default Navbar;
