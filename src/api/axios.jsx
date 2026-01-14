// Fetch the api

import axios from "axios";


export default axios.create({
    baseURL: "https://www.omdbapi.com",
});