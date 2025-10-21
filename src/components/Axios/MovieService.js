import {API_KEY} from "../../api/apiConfig";
import axiosInstance from "../../api/axiosInstance";

export const SearchMovieByName = async (values, page) =>{
    try {
        const send = {
            apikey: API_KEY,
            s: values.filmName,
            type: values.optionsForFind,
            page: page
        };

        const response = await axiosInstance.get("", {params: send});
        return response.data;
    }
    catch (error) {
        console.error(error);
    }
}


export const SearchMovieById = async (id) =>{
    try{
        const send = {
            apikey: API_KEY,
            i: id,
            plot: "short"
        }

        const response = await axiosInstance.get("", {params: send});
        return response.data;
    }
    catch (error) {
        console.error(error);
    }
}
