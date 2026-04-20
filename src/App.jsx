// App.js
import React, { lazy, Suspense, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "../src/components/Header";
import Cart from "./pages/Cart";

const Home = lazy(() => import("../src/pages/Home"));
const Products = lazy(() => import("../src/pages/Product"));


export default function App() {

  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Suspense><Home /></Suspense>} />
        <Route
          path="/products"
          element={<Suspense><Products /></Suspense>}
        />
        <Route path="/cart" element={<Suspense><Cart /></Suspense>} />
      </Routes>
    </BrowserRouter>
  );
}