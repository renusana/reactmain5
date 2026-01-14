// Movie card paeg

import { Link } from "react-router-dom";
import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";


export default function MovieCard({ movie }) {
    const { addFavorite } = useContext(FavoritesContext);


    return (
        <div>
            <h4>{movie.Title}</h4>
            <img src={movie.Poster} width="150" />
            <br />
            <Link to={`/movie/${movie.imdbID}`}>Details</Link>
            <button onClick={() => addFavorite(movie)}>❤️</button>
        </div>
    );
}