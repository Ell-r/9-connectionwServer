import InformationRow from "../../../components/InformationRow";
import "./FilmInfo.css";

const FilmInfo = ({film, onClose, color, backgroundColor}) =>{

    const values = {
        Title: film.Title,
        Year: film.Year,
        Genre: film.Genre,
        Country: film.Country,
        Director: film.Director,
        Writer: film.Writer,
        Actors: film.Actors,
        Awards: film.Awards,
    };

    return(
        <div className = {"detail-info-modal"}>
            <div style={{backgroundColor: backgroundColor, color: color}} className = {"detail-info-content gap-5"}>
                <img src = {film.Poster} width={"650px"} height={"1052px"} alt = "photo"/>

                <div className = "d-flex flex-column gap-3 align-items-start w-100 mt-5">
                    {Object.entries(values).map(([name, value], index) => (
                        <InformationRow name={name} key={index} value={value} />
                    ))}
                </div>

                <i onClick = {onClose} className="xmark-icon fa-solid fa-xmark"></i>
            </div>
        </div>
    );
}

export default FilmInfo;