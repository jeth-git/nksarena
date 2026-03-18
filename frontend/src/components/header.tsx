import { NavLink } from "react-router-dom"
import logo from "../assets/nksarena_logo.png"
import { IoSearchOutline } from "react-icons/io5"
import { MdClose, MdOutlineMenu } from "react-icons/md"
import { useState } from "react"

import {navigation} from "../constants/navigations"


const Header = () => {
    const [openMenu, setOpenMenu] = useState(false)

    const toggleMenu  = () => {
        setOpenMenu(!openMenu)
    }
  return (
    <div className="min-w-full h-20 shadow-lg fixed top-0 z-40 bg-white md:p-2">
      <div className="container mx-auto flex items-center justify-between px-10 md:px-0 md:gap-10">
        <a href="/">
            <img
                src={logo}
                alt=""
                className="min-w-[70px] min-h-[70px] max-w-[70px] max-h-[70px]"
            />
        </a>
        {/* desktop view  */}
        <nav className="hidden lg:block">
            <ul className="flex gap-5">
                {
                    navigation.map((nav, index) => (
                        <li key={index}>
                            <NavLink 
                                to={nav.link}
                                className={({isActive}) => `${isActive ? 'text-primary' : 'text-black'} font-semibold hover:text-primary duration-300 md:text-md`}
                            >
                                {nav.name?.toUpperCase()}
                            </NavLink> 
                        </li>
                    ))
                }
            </ul>
        </nav>
        
        <div className="flex">
            <div className="flex items-center gap-5">
                <div className="text-primary text-3xl cursor-pointer">
                    <IoSearchOutline />
                </div>
                <a href="/video-gallery" className="hidden lg:block btn">
                    Nk's Event Services
                </a>
            </div>

            {/* mobile view */}
            <div className="lg:hidden">
                <div>
                    <MdOutlineMenu 
                        className="text-primary text-3xl cursor-pointer"
                        onClick={toggleMenu}
                    />
                </div>
                <div className={`${openMenu ? '-right-0' : '-right-[100%]'} absolute fixed top-0 translate-all duration-300 bg-primary h-full min-w-[300px] max-w-[300px]`}>
                    <div className="flex justify-end pr-10 pt-10">
                        <MdClose 
                            className="text-white text-3xl cursor-pointer"
                            onClick={toggleMenu}
                        />
                    </div>
                    <ul className="pt-10 pl-10 flex flex-col gap-5">
                        {
                            navigation.map((nav, index) => (
                                <li key={index}>
                                    <NavLink 
                                        to={nav.link}
                                        className={({isActive}) => `${isActive ? 'text-white' : 'text-black'} font-semibold hover:text-white duration-200`}
                                    >
                                        {nav.name?.toUpperCase()}
                                    </NavLink> 
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Header
