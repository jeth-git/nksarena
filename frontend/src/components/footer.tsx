import { NavLink } from "react-router-dom"
import { navigation } from "../constants/navigations"
import logo from "../assets/nksarena_logo.png"

const Footer = () => {
  return (
    <div className="min-h-full flex flex-col pt-10 min-w-[100%]">
      <div className="h-[50%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 text-center pb-10 md:p-10 bg-gray-200">
        <div className="flex flex-col gap-2 text-xl">
          <p className="text-gray-500 text-sm">Location</p>
          <div>Fakoship Plaza Clerk quarters</div>
          <div>Buea, Cameroon</div>
        </div>
        <div className="flex flex-col text-xl">
          <p className="text-gray-500 text-sm">Email us</p>
          <div>support@nksarena.com</div>
        </div>
        <div className="flex flex-col text-xl">
          <p className="text-gray-500 text-sm">Phone Support</p>
          <div className="text-primary">+237 671-507-654</div>
        </div>
        <div>
          <a href="/contact" className="btn">
            Contact Us
          </a>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 bg-gray-500 py-20 gap-5">
        <div className="text-white flex flex-col items-center justify-center">
          <a href="/">
            <img
                src={logo}
                className="w-[150px] h-[150px]"
            />
          </a>
          <div className="text-center">
            Copyright&copy; 2024 NK'sArena. All Rights Reserved.
          </div>
        </div>
        <div className="flex flex-col items-center">
          <h6 className="text-sm text-primary">EXPLORE MORE</h6>
          <ul className="text-white flex flex-col text-center gap-1">
          {
            navigation.map((nav, index) => (
              <li key={index} className="text-sm hover:text-primary">
                {
                  (nav.name?.toLocaleLowerCase() === "home" ||
                   nav.name?.toLocaleLowerCase() === "about us" || 
                   nav.name?.toLocaleLowerCase() === "blog" 
                  )
                    && 
                  <NavLink to={nav.link}>{nav.name}</NavLink>
                }
                {
                  nav.name?.toLocaleLowerCase() === "blogs and tips" 
                    && 
                  <NavLink to={nav.link}>Blog</NavLink>
                }
                {
                  nav.name?.toLocaleLowerCase() === "contact" 
                    && 
                  <NavLink to={nav.link}>{nav.name}</NavLink>
                }
              </li>
            ))
          }
          </ul>
        </div>
        <div className="flex flex-col items-center">
          <h6 className="text-sm text-primary">USEFUL LINKS</h6>
          <ul className="text-white flex flex-col text-center gap-1">
            {
              navigation.map((nav, index) => (
                <li key={index} className="text-sm hover:text-primary">
                  {nav.name?.toLocaleLowerCase() === "image gallery" && <NavLink to={nav.link}>Gallery</NavLink>}
                  {
                    nav.name?.toLocaleLowerCase() === "contact" 
                      && 
                    <NavLink to={nav.link}>{nav.name}</NavLink>
                  }
                  {
                    nav.name?.toLocaleLowerCase() === "blog and tips"
                    &&
                    <NavLink to={nav.link}>Tips & Styles</NavLink>
                  }
                </li>
              ))
            }
          </ul>
        </div>
        <div className="flex flex-col items-center text-white text-sm">
          <p className="text-primary text-3xl font-semibold">JOIN OUR MAILING LIST</p>
          <p>To Receive invitations, updates and bonuses for purchasing</p>
        </div>
      </div>
    </div>
  )
}

export default Footer
