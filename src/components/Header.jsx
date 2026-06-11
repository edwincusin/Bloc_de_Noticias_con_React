import { Link } from 'react-router-dom'
import { AiFillHome } from 'react-icons/ai'
import { MdNewReleases, MdSecurity } from 'react-icons/md'
import { RiGovernmentLine } from 'react-icons/ri'
import { TbWorld } from 'react-icons/tb'
import { MdAttachMoney } from 'react-icons/md'

function Header() {
    return (
        <header>
            <div>
                BLOC <span style={{ color: '#ffffff' }}>NOTICIAS</span>
            </div>
            <nav>
                <Link to='/'><AiFillHome /> Inicio</Link>
                <Link to='/'><MdNewReleases /> Lo Último</Link>
                <Link to='/'><RiGovernmentLine /> Política</Link>
                <Link to='/'><MdAttachMoney /> Economía</Link>
                <Link to='/'><MdSecurity /> Seguridad</Link>
                <Link to='/'><TbWorld /> Internacional</Link>
            </nav>
        </header>
    )
}


export default Header;