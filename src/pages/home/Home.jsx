import {useState} from "react";
import FilmCard from "../../pages/filmCard/FilmCard";
import * as Yup from 'yup';
import {useFormik} from 'formik';
import InputsMain from "../../components/InputsMain";
import SelectMain from "../../components/SelectMain";
import {SearchMovieByName, SearchMovieById} from "../../components/Axios/MovieService";
import "./Home.css";
import FilmInfo from "../modal/modalWindowDetailsAboutFilm/FilmInfo";
import SettingsModal from "../modal/modalWindowSettings/SettingsModal";

const validationSchema = Yup.object().shape({
    optionsForFind: Yup.string().required("Please choose valid options"),
    filmName: Yup.string().required("The field is required.")
})

const Home = () => {

    const initialValues = {
        optionsForFind: "movie",
        filmName: "",
    }

    const [films, setFilms] = useState([])
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [selectedFilm, setSelectedFilm] = useState(null);
    const [backgroundColor, setBackgroundColor] = useState("#ffffff");
    const [color, setColor] = useState("#a35050");
    const [settingsWindows, setSettingsWindows] = useState(false);

    const handleFormikSubmit = async (values) => {
        const result = await SearchMovieByName(values, 1);
        setFilms(result.Search);
        setTotalPages(Math.floor(parseInt(result.totalResults) / 10));
        setCurrentPage(2);
    }

    const formik = useFormik({
        initialValues: initialValues,
        validationSchema: validationSchema,
        onSubmit: handleFormikSubmit
    });

    const {values, handleSubmit, errors, touched, handleChange} = formik;

    const handleOnClickMore = async (event) =>{
        const result = await SearchMovieByName(values, currentPage);
        setCurrentPage(currentPage + 1);
        setFilms([...films, ...result.Search]);
    }

    const handleOnClickFilmCard = async (id) =>{
        const response = await SearchMovieById(id);
        setSelectedFilm(response);
    }

    const handleOnClickSettings = () =>{
        setSettingsWindows(true);
    }

    return (


       <div className={"main-div"} style={{backgroundColor: backgroundColor, color: color}}>


           <i onClick = {handleOnClickSettings} className="settings-icon fa-solid fa-gear"></i>

           <form onSubmit={handleSubmit} className = "d-flex flex-column align-items-center justify-content-center" noValidate>
               <div className = "find-by-params-window p-5 mt-5 rounded-3">

                   <SelectMain color = {color} name={"optionsForFind"} values={["Movie", "Series", "Episode"]} onChange={handleChange} error={errors.optionsForFind} touched={touched.optionsForFind} value = {values.optionsForFind}/>

                   <InputsMain color = {color} value = {values.filmName} onChange = {handleChange} type={"text"} name ={"filmName"} placeholder ={"Film's name"} error={errors.filmName} touched={touched.filmName}/>

                   <button className={"btn w-100 border border-gray mt-5"} type = "submit">Find</button>
               </div>
           </form>


           <div className = "d-flex flex-row flex-wrap mt-5">
               {
                   films.map((array, index) =>(
                       <FilmCard onClick = {handleOnClickFilmCard} poster = {array.Poster} date={array.Year} title={array.Title} id = {array.imdbID} key = {index}/>
                   ))
               }
           </div>

           <div className={"d-flex flex-column justify-content-center align-items-center"}>
               <button style={{color: color}} disabled={currentPage > totalPages} onClick = {handleOnClickMore} className = " mt-5 mb-5 w-50 btn border border-grayu">More</button>
           </div>

           {
               settingsWindows && (
                   <SettingsModal
                       backgroundColor={backgroundColor}
                       color={color}
                       setBackgroundColor={setBackgroundColor}
                       setColor={setColor}
                       onClose={() => setSettingsWindows(false)}
                   />
               )
           }


           {
               selectedFilm && (
                   <FilmInfo
                       film = {selectedFilm}
                       onClose = {() => setSelectedFilm(null)}
                       color = {color}
                       backgroundColor = {backgroundColor}
                   />
               )
           }


       </div>
    );
}
export default Home;