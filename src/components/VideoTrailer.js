import { useSelector } from 'react-redux';
import useVideoTrailer from '../hooks/useVideoTrailer';

const VideoTrailer = ({ movieId }) => {

const videoTrailerId = useSelector((state)=>state.movies?.videoTrailer);
 useVideoTrailer(movieId);

    return (
        <div>
            <iframe 
            className="w-full aspect-video"
             src={`https://www.youtube.com/embed/${videoTrailerId?.key}?autoplay=1&mute=1`}
             title="YouTube video player" 
             allow="accelerometer;
              autoplay; clipboard-write; 
              encrypted-media; gyroscope;
               picture-in-picture; web-share" 
               referrerPolicy="strict-origin-when-cross-origin"></iframe>
        </div>
    )
}

export default VideoTrailer