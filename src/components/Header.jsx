import { Link } from 'react-router-dom'

function Header() {
    return (
        <header>
            <div>BLOC NOTICIAS</div>
            <nav>
                <Link to='/'>Inicio</Link>
                <Link to='/'>Noticias</Link>
            </nav>
        </header>
    )
}

export default Header;