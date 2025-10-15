import React, { useState } from 'react';
import './App.css';
import imageRickandMorty from './img/rick-morty.png';
import Character from './components/Character';

const App = () => {
  // Agregamos un estado para almacenar los datos
  const [characters, setCharacters] = useState(null);

  const [info, setInfo] = useState({});
  
  const BASE_URL = 'https://rickandmortyapi.com/api/character/';
  
  const reqAPI = async (url = BASE_URL) => {
    try 
    {
      const api = await fetch(url);
      const charactersAPI = await api.json();

      if (charactersAPI.error)
      {
        setCharacters([]);
        setInfo({});
        console.error(charactersAPI.error);
        return;
      }
      setCharacters(charactersAPI.results);
      setInfo(charactersAPI.info);
    }
    catch (error)
    {
      console.error("Error al obtener los datos: ", error);
      setCharacters([]);
      setInfo({});
    }
  }

  const onNext = () => {
    info.next && reqAPI(info.next);
  }

  const onPrevius = () => {
    info.prev && reqAPI(info.prev);
  }

  const onSearchByName = (name, pageNumber) => {
    let query = '';
    if (name.trim())
    {
      query += `name=${encodeURIComponent(name.trim())}`;
    }

    if (pageNumber)
    {
      if (query) query += '&';
      query += `page=${pageNumber}`;
    }

    const searchUrl = query ? `${BASE_URL}?${query}` : BASE_URL;

    reqAPI(searchUrl);
  }

  return (
    <div className="App">
      <header>
        <h1 className="title">Rick and Morty</h1>
        {
          characters ? (
            <Character 
              characters={characters} 
              setCharacters={setCharacters} 
              info={info}
              onNext={onNext}
              onPrevius={onPrevius}
              onSearchByName={onSearchByName}
            />
          ) : (
            <>
              <img src={imageRickandMorty} alt="Rick&Morty" className="img-home" />
              <br />
              <button onClick={() => reqAPI()} className="btn-search">Buscar Personajes</button>
            </>  
          )
        }
      </header>
    </div>
  );
}

export default App;