import "../css/MovieCard.css"
import { useMovieContext } from "../contexts/MovieContext"

function MovieCard({movie}) {
    const {isFavorite, addToFavorites, removeFromFavorites} = useMovieContext()
    const favorite = isFavorite(movie.id)

    function onFavoriteClick(e) {
        e.preventDefault()
        if (favorite) removeFromFavorites(movie.id)
        else addToFavorites(movie)
    }

    const posterUrl = movie.poster_path 
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : 'https://via.placeholder.com/500x750/1a1a1a/ffffff?text=No+Poster';

    return <div className="movie-card">
        <div className="movie-poster">
            <img src={posterUrl} alt={movie.title} onError={(e) => {
                e.target.src = 'https://via.placeholder.com/500x750/1a1a1a/ffffff?text=No+Poster';
            }}/>
            <div className="movie-overlay">
                <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteClick}>
                    ♥
                </button>
            </div>
        </div>
        <div className="movie-info">
            <h3>{movie.title}</h3>
            <p className="movie-year">{movie.release_date?.split("-")[0]}</p>
            {movie.overview && (
                <p className="movie-description">{movie.overview}</p>
            )}
        </div>
    </div>
}

export default MovieCard