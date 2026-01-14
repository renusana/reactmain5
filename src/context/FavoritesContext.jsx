// Context API

import { createContext, useState } from "react";


export const FavoritesContext = createContext();


export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState([]);


    const addFavorite = movie => {
        setFavorites(prev => [...prev, movie]);
    };


    return (
        <FavoritesContext.Provider value={{ favorites, addFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
};