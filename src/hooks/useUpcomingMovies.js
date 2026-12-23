import { useDispatch } from "react-redux";
import { API_KEY } from "../utils/constant";
import { useEffect } from "react";
import { addUpcomingMovies } from "../utils/movieSlice"; 

const useUpcomingMovies = () =>{
    const dispatch = useDispatch();
  const fetchUpComingMovies = async() =>{
    const data = await fetch("https://api.themoviedb.org/3/movie/upcoming",API_KEY);
    const jsonData = await data.json();
   
    dispatch(addUpcomingMovies(jsonData.results));
  }

  useEffect(()=>{
    fetchUpComingMovies();
  },[])
}

export default useUpcomingMovies;