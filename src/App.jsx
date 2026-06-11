import './App.css'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Header from './components/Header.jsx'
import ListaNoticias from './components/ListaNoticias.jsx'

function App() {

  return (
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route
          path="/"
          element={
            <ListaNoticias/>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
