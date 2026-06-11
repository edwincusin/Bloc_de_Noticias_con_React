import { Link } from 'react-router-dom'

function Header() {
    return (
        <header>
            <div>
                BLOC <span style={{ color: '#1a1a2e' }}>NOTICIAS</span>
            </div>
            <nav>
                <Link to='/'>Inicio</Link>
                <Link to='/'>Noticias</Link>
                <Link to='/'>Lo Último</Link>
                <Link to='/'>Política</Link>
                <Link to='/'>Economia</Link>
                <Link to='/'>Seguridad</Link>
                <Link to='/'>Internacionl</Link>
            </nav>
        </header>
    )
}

export default Header;