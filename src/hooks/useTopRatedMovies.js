import { useDispatch } from "react-redux";
import { API_KEY } from "../utils/constant";
import { useEffect } from "react";
import { addTopRatedMovies } from "../utils/movieSlice"; 

const useTopratedMovies = () =>{
    const dispatch = useDispatch();
  const fetchTopRatedMovies = async() =>{
    const data = await fetch("https://api.themoviedb.org/3/movie/top_rated",API_KEY);
    const jsonData = await data.json();
   
    dispatch(addTopRatedMovies(jsonData.results));
  }

  useEffect(()=>{
    fetchTopRatedMovies();
  },[])
}

export default useTopratedMovies;