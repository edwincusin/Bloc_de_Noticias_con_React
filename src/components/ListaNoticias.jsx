import { useState, useEffect } from 'react';
import TarjetaNoticia from './TarjetaNoticia.jsx'

function ListaNoticias() {
    const [noticias, setNoticias] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')             // 1. Haz la petición
            .then(response => response.json())                          // 2. ENTONCES convierte a JSON
            .then(data => setNoticias(data.slice(0, 12)))               // 3. ENTONCES guarda los datos// Limitamos a 12 noticias por UX
            .catch(error => console.error('Error fetching:', error));   // 4. Si algo falla, atrápalo
    }, []);

    return (
        <div className="grid-noticias">
            {noticias.map(noticia => (
                <TarjetaNoticia key={noticia.id} info={noticia} />
            ))}
        </div>
    );
}

export default ListaNoticias;