import { API_KEY } from "../utils/constant";
import { useEffect } from "react";
import {useDispatch} from 'react-redux';
import { addNowPlayingMovies } from "../utils/movieSlice"

export const useNowPlayingMovies = () =>{
const dispatch = useDispatch();

  const getNowPlayingMovies = async () =>{
    const data = await fetch('https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1', API_KEY);
    const jsonData = await data.json();
    dispatch(addNowPlayingMovies(jsonData.results));
  }

  useEffect(()=>{
   getNowPlayingMovies();
  },[]);
}