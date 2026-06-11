import { FaArrowRight, FaNewspaper } from 'react-icons/fa'

function TarjetaNoticia({ info }) {
    return (
        <div className="card">
            <div className="card-id">
                <FaNewspaper /> N°{info.id}
            </div>
            <div className="card-title">{info.title}</div>
            <div className="card-body">{info.body}</div>
            <button className="card-btn">
                Leer más <FaArrowRight />
            </button>
        </div>
    )
}

export default TarjetaNoticia;