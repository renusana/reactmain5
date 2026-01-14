// Custom hook

import { useEffect, useState } from "react";
import axios from "../api/axios";


export default function useMovies(search, page) {
    const [movies, setMovies] = useState([]);
    const [total, setTotal] = useState(0);


    useEffect(() => {
        if (!search) return;


        axios
            .get(`/?apikey=YOUR_API_KEY&s=${search}&page=${page}`)
            .then(res => {
                setMovies(res.data.Search || []);
                setTotal(Number(res.data.totalResults));
            });
    }, [search, page]);


    return { movies, total };
}