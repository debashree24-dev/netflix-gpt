
const MovieCard = ({posterPath}) => {
    
  return (
    <div className="w-64 h-auto pr-4">
        <img alt="Movie card" 
                    src={`https://image.tmdb.org/t/p/w500${posterPath}`}/>

    </div>
  )
}

export default MovieCard