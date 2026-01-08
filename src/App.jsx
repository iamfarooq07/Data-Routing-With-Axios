import React from "react";
import AxiosData from "./components/AxiosData";
import InputData from "./components/InputData";
import { Route, Routes } from "react-router";

function App() {
  return (
    <div>
      <Routes>
        <Route index element={<InputData />} />
        <Route path="/Data" element={<AxiosData />} />
      </Routes>
    </div>
  );
}

export default App;
