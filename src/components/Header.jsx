import { Link } from "react-router";
import NavBar from "./NavBar";


const Header = () => {
  return (
    <header className="flex justify-between bg-slate-800 p-8 text-white font-bold">
      <Link to="/"><span>DEVMOUNTAIN LOGO</span></Link>
      <NavBar />
    </header>
  )
};

export default Header;
