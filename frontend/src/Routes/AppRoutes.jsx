import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Create from "../Pages/Create";
import Read from "../Pages/Read";
import Update from "../Pages/Update";
import UserLayout from "../Layout/UserLayout";
import Home from "../Pages/Home";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<UserLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<Create />} />
          <Route path="/read" element={<Read />} />
          <Route path="/update/:_id" element={<Update />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
