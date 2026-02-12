import { useState } from 'react'
import Profesores from './components/Profesores'
import Materias from './components/Materias'
import Alumnos from './components/Alumnos'
import Inscripciones from './components/Inscripciones'

function App() {
  const [tab, setTab] = useState('profesores')

  return (
    <div className="app">
      <h1 style={{ marginBottom: '20px', color: '#333' }}>Sistema Universitario</h1>
      
      <div className="tabs">
        <button className={tab === 'profesores' ? 'tab active' : 'tab'} onClick={() => setTab('profesores')}>
          Profesores
        </button>
        <button className={tab === 'materias' ? 'tab active' : 'tab'} onClick={() => setTab('materias')}>
          Materias
        </button>
        <button className={tab === 'alumnos' ? 'tab active' : 'tab'} onClick={() => setTab('alumnos')}>
          Alumnos
        </button>
        <button className={tab === 'inscripciones' ? 'tab active' : 'tab'} onClick={() => setTab('inscripciones')}>
          Inscripciones
        </button>
      </div>

      {tab === 'profesores' && <Profesores />}
      {tab === 'materias' && <Materias />}
      {tab === 'alumnos' && <Alumnos />}
      {tab === 'inscripciones' && <Inscripciones />}
    </div>
  )
}

export default App
