import { useDispatch } from "react-redux";
import { API_KEY } from "../utils/constant";
import { useEffect } from "react";
import { addPopularMovies } from "../utils/movieSlice"; 

const usePopularMovies = () =>{
    const dispatch = useDispatch();
  const fetchPopularMovies = async() =>{
    const data = await fetch("https://api.themoviedb.org/3/movie/popular",API_KEY);
    const jsonData = await data.json();
   
    dispatch(addPopularMovies(jsonData.results));
  }

  useEffect(()=>{
    fetchPopularMovies();
  },[])
}

export default usePopularMovies;