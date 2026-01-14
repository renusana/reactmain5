// Favorites page

import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";


export default function Favorites() {
    const { favorites } = useContext(FavoritesContext);


    return favorites.map(movie => <h4 key={movie.imdbID}>{movie.Title}</h4>);
}