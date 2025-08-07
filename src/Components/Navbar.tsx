import { RiShoppingCart2Line } from "react-icons/ri";
import { HiMenu } from 'react-icons/hi';
import logo2 from "../Assets/logo.png";
import logo1 from "../Assets/logo.svg";

const Navbar: React.FC = () => {
  return (
    <header className="flex justify-between items-start py-2 bg-white">
     
      <div className="text-black text-left leading-tight font-bold text-sm space-y-1">
        <a href="/" className='flex flex-col items-start'>
            <img src={logo1} className='w-[30%]'/>
            <img src={logo2} className='w-[20%]  md:-ml-3 sm:-ml-2 -ml-1'/>
        </a>
      </div>

     
      <div className="flex items-center space-x-10 text-xs font-medium text-black uppercase">
        <a href="#" className="hover:underline md:block hidden">Shop</a>
        <a href="#" className="hover:underline md:block hidden">Catering</a>
        <a href="#" className="hover:underline md:block hidden">Donate</a>

        <HiMenu size={18} className="cursor-pointer" />
        <RiShoppingCart2Line size={16} className="cursor-pointer" />
      </div>
    </header>
  );
};

export default Navbar;
