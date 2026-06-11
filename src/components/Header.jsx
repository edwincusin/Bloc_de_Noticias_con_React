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
            </nav>
        </header>
    )
}

export default Header;