

const VideoTitle = ({title,overview}) => {
  return (
      <div className="pl-20 absolute top-1/4 text-white space-y-4 bg-gradient-to-r from-black to-transparent p-4 w-full max-w-2xl">
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="text-lg w-1/2">{overview}</p>
          <div className="mt-4 space-x-4">
              <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 opacity-90">
                  <span aria-hidden="true">▶</span> Play
              </button>
              <button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">More Info</button>
          </div>
      </div>
  )
}

export default VideoTitle