import VideoTitle from './VideoTitle';
import VideoTrailer from './VideoTrailer';
import { useSelector } from 'react-redux';

const MainContainer = () => {
    const nowPlayingMovieList = useSelector((state)=> state.movies?.nowPlayingMovies);
    const mainMovie = nowPlayingMovieList && nowPlayingMovieList[0];

    if (!mainMovie) {
      return <div>Loading...</div>;
    }

    const {original_title,overview,id} = mainMovie;

  return (
    <div>
        <VideoTitle title={original_title} overview={overview} />
        <VideoTrailer movieId={id} />
    </div>

  )
}

export default MainContainer