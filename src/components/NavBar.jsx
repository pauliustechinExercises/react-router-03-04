import { NavLink } from "react-router"

const NavBar = () => {
  return (
    <nav className="flex gap-4">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/topics">Topics</NavLink>
    </nav>
  )
}

export default NavBar