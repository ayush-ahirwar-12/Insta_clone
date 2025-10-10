import React from 'react';
import {
  Home,
  Search,
  Compass,
  Film,
  MessageCircle,
  Heart,
  PlusSquare,
  User,
  Menu,
  Grid
} from 'lucide-react';
import { NavLink as RouterNavLink, useLocation } from "react-router";
import { useDispatch } from 'react-redux';
import { logoutUserApi } from '../../features/actions/authActions';


const navLinks = [
  { name: "Home", icon: <Home className="w-6 h-6" />, active: true , to:"/home" },
  { name: "Search", icon: <Search className="w-6 h-6" /> },
  { name: "Explore", icon: <Compass className="w-6 h-6" /> , to:"/home/explore" },
  { name: "Reels", icon: <Film className="w-6 h-6" /> },
  { name: "Messages", icon: <MessageCircle className="w-6 h-6" />, badge: '9+', to:"/home/Messages" },
  { name: "Notifications", icon: <Heart className="w-6 h-6" /> },
  { name: "Create", icon: <PlusSquare className="w-6 h-6" /> },
  { name: "Profile", icon: <User className="w-6 h-6 rounded-full object-cover" />, isProfile: true },
  { name: "More", icon: <Menu className="w-6 h-6" /> },
  { name: "more about meta", icon: <Grid className="w-6 h-6" /> },
];

const NavLink = () => {
  const dispatch = useDispatch();
  const logoutHandler = ()=>{
    try {
      let res = dispatch(logoutUserApi());
    } catch (error) {
      console.log("error in logout",error);
      
    }
  }
  return (
    <div className=" flex flex-col py-6 px-2 w-56">
      {navLinks.map(({ name, icon, active, badge, to, isProfile }, idx) => (
        <RouterNavLink
          key={name}
          to={to} 
          className={`flex items-center gap-4 py-3 px-4 rounded-lg mb-1 cursor-pointer hover:bg-neutral-900 
            ${active ? 'font-semibold text-white' : 'text-neutral-300'}
            ${idx === navLinks.length - 2 ? "mt-auto" : ""}`}
        >
          <span className="relative">
            {icon}
            {badge && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-xs rounded-full px-1.5 py-0.5 text-white font-bold">
                {badge}
              </span>
            )}
          </span>
          <span className={active ? "text-white" : "text-neutral-200"}>
            {name}
          </span>
        </RouterNavLink>
      ))}
      <button onClick={logoutHandler}>Log Out</button>
    </div>
  );
};

export default NavLink;
