// Movie details

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "../api/axios";


export default function MovieDetails() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);


    useEffect(() => {
        axios
            .get(`/?apikey=YOUR_API_KEY&i=${id}`)
            .then(res => setMovie(res.data));
    }, [id]);


    if (!movie) return <p>Loading...</p>;


    return (
        <div>
            <h2>{movie.Title}</h2>
            <p>{movie.Plot}</p>
        </div>
    );
}