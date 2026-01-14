import React, { Suspense, lazy } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Loader from "./components/Loader";


const Home = lazy(() => import("./pages/Home"));
const MovieDetails = lazy(() => import("./pages/MovieDetails"));
const Favorites = lazy(() => import("./pages/Favorites"));


export default function App() {
  return (
    <>
      <h1 style={{ color: "darkorange" }}>Movie Search App</h1>
      <nav>
        <Link to="/">Home</Link> | <Link to="/favorites">Favorites</Link>
      </nav>


      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </Suspense>
    </>
  );
}