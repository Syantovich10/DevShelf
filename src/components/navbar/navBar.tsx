import {IoPerson} from "react-icons/io5";
import {NavLink} from "react-router";
import './navbar.scss'


const NavBar = () => {
    return (
        <nav className="navbar">
            <NavLink to="/" className="navbar__logo">DevShelf</NavLink>
            <div className="navbar__links">
                <NavLink
                    className="navbar__link navbar__link--active"
                    to="/"
                    style={({isActive}: { isActive: boolean }) => ({
                        color: isActive ? '#9d4300' : 'inherit',
                        fontWeight: isActive ? 'bold' : 'normal',
                        borderBottom: isActive ? '2px solid #9d4300' : 'none',
                    })}
                >Catalog</NavLink>
                <NavLink
                    className="navbar__link"
                    to="/profile"
                    style={({isActive}: { isActive: boolean }) => ({
                        color: isActive ? '#9d4300' : 'inherit',
                        fontWeight: isActive ? 'bold' : 'normal',
                        borderBottom: isActive ? '2px solid #9d4300' : 'none',
                    })}
                >My Profile</NavLink>
            </div>
            <div className="navbar__actions">
                <NavLink to='/profile'><button><IoPerson></IoPerson></button></NavLink>
            </div>
        </nav>
    )
}

export default NavBar;