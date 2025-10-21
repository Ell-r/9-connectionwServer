import "./FilmCard.css";

const FilmCard = ({poster, title, date, id, onClick}) =>{
    return (
            <div onClick = {() => onClick(id)} id = {id} className = "m-4 film-card border border-gray rounded-3 position-relative">
                <img src = {poster} alt = "films-photo" height={"400px"} width = "300px"/>

                <div className = "film-card-content d-flex flex-column justify-content-center align-items-center">
                    <h3>{title}</h3>
                    <h4>{date}</h4>
                </div>
            </div>
    );
}

export default FilmCard;