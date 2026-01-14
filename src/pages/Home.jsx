// Home page

import { useState } from "react";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import useMovies from "../hooks/useMovies";


export default function Home() {
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);


    const { movies, total } = useMovies(search, page);


    return (
        <div>
            <SearchBar onSearch={setSearch} />
            {movies.map(movie => (
                <MovieCard key={movie.imdbID} movie={movie} />
            ))}
            {total > 10 && <Pagination page={page} setPage={setPage} />}
        </div>
    );
}