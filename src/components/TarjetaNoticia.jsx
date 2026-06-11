
function TarjetaNoticia({info }) {
    return (
        <div>
            <div>
                {info.id}
            </div>
            <div>
                {info.title}
            </div>
            <div>
                {info.body}
            </div>
        </div>
    )
}

export default TarjetaNoticia;