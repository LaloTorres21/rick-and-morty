import React, { useState } from 'react'
import './Character.css'

const Character = ({ characters, setCharacters, info, onNext, onPrevius, onSearchByName }) => {
    // Funcion para resetear personajes
    const resetCharacters = () => {
        setCharacters(null)
    }

    // Funcion para buscar personajes
    const [nameInput, setNameInput] = useState('');

    const handleSearch = () => {
        if (nameInput.trim())
        {
            onSearchByName(nameInput.trim(), 1);
        }
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter')
        {
            handleSearch();
        }
    }

    const getCurrentPage = () => {
        if (info.next)
        {
            const nextMatch = info.next.match(/page=(\d+)/);
            return nextMatch ? parseInt(nextMatch[1]) - 1 : 1;
        }

        if (info.prev)
        {
            const prevMatch = info.prev.match(/page=(\d+)/);
            return prevMatch ? parseInt(prevMatch[1]) + 1 : info.pages;
        }

        return 1;
    }

    const currentPage = getCurrentPage();

    const PaginationControls = () => {
        const totalPages = info.pages;

        const handlePageChange = (e) => {
            const selectedPage = parseInt(e.target.value);
            onSearchByName(nameInput, selectedPage);
        };

        return (
            <div className='page-select-container'>
                <label htmlFor="page-select">
                    Ir a la página: 
                </label>
                <select id="page-select" value={currentPage} onChange={handlePageChange} className='page-select-dropdown'>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                        <option key={page} value={page}>
                            Página {page}
                        </option>
                    ))}
                </select>
            </div>
        );
    }
    
  return (
    <> 
        <div className='characters'>
            <h1>Characters</h1>
            <div className='container-filters'>
                <div className='control-navegacion'>
                    <button onClick={onPrevius} className='btn-navegar' disabled={!info.prev}>
                    Anterior
                    </button>
                    <button onClick={onNext} className='btn-navegar' disabled={!info.next}>
                        Siguiente
                    </button>
                </div>

                <div className='control-busqueda'>
                    <label htmlFor="resistor-name">
                        Nombre: 
                    </label>
                    <input type="text" id='nombre' value={nameInput} onChange={(e) => setNameInput(e.target.value)} onKeyPress={handleKeyPress}/>
                    <button onClick={handleSearch} className='btn-buscar'>
                        Buscar
                    </button>
                </div>
            </div>
            <br />
            <button className='back-home' onClick={resetCharacters}>
                Volver al inicio
            </button>
            <div className='container-characters'>
                {
                    characters.map((character, index) => (
                        <div className='character-container' key={index}>
                            <div>
                                <img src={character.image} alt={character.name} />
                            </div>
                            <div>
                                <h3>
                                    {character.name}
                                </h3>
                                <h6>
                                    {
                                        character.status === 'Alive' ? (
                                            <>
                                                <span className='alive'>
                                                    Alive
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <span className='dead'>
                                                    Dead
                                                </span>
                                            </>
                                        )
                                    }
                                </h6>
                                <p>
                                    <span className='text-grey'>
                                        Episodios: 
                                    </span>
                                    <span>
                                        {character.episode.length}
                                    </span>
                                </p>
                                <p>
                                    <span className='text-grey'>
                                        Especie: 
                                    </span>
                                    <span>
                                        {character.species}
                                    </span>
                                </p>
                            </div>
                        </div>
                    ))
                }
            </div>
            {info.pages > 1 && <PaginationControls />}
            <button className='back-home' onClick={resetCharacters}>
                Volver al inicio
            </button>
        </div>
    </>
    
  )
}

export default Character