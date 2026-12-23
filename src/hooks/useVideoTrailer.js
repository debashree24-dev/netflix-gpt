import { API_KEY } from '../utils/constant';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addVideoTrailer } from '../utils/movieSlice';

const useVideoTrailer = (movieId) => {
    const dispatch = useDispatch();
    const getVideoTrailer = async () => {
        const data = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`, API_KEY);
        const jsonData = await data.json();
        const filteredData = jsonData.results.filter(video => video.type === 'Trailer');
        const trailer = filteredData.length !== 0 ? filteredData[0] : jsonData.results[0];
        dispatch(addVideoTrailer(trailer));
      
    }

    useEffect(() => {
        getVideoTrailer();
    }, [])
}

export default useVideoTrailer;
