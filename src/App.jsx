import { useState } from 'react'
import './App.css'
import HolaMundo from "./components/HolaMundo";
import Perfil from "./components/Perfil";
import Contador from "./components/Contador";
import ListaTareas from "./components/ListaTareas";

function App() {
  return (
    <div>
      <HolaMundo />
      <Perfil nombre="Wilver" edad={22} />
      <Contador />
      <ListaTareas />
    </div>
  );
}

export default App;
