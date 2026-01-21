import React from "react";
import { Route, Routes } from "react-router-dom";
import Community from "./peges/Community";
import Dashboard from "./peges/Dashboard";
import Layout from "./peges/Layout";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="community" element={<Community />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
