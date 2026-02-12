import { useState, useEffect } from 'react'
import { supabase } from '../supabase'

interface Inscripcion {
  id: number
  alumno_id: number
  materia_id: number
}

interface Alumno {
  id: number
  nombre: string
}

interface Materia {
  id: number
  nombre: string
}

export default function Inscripciones() {
  const [inscripciones, setInscripciones] = useState<Inscripcion[]>([])
  const [alumnos, setAlumnos] = useState<Alumno[]>([])
  const [materias, setMaterias] = useState<Materia[]>([])
  const [alumnoId, setAlumnoId] = useState('')
  const [materiaId, setMateriaId] = useState('')

  useEffect(() => {
    fetchInscripciones()
    fetchAlumnos()
    fetchMaterias()
  }, [])

  async function fetchInscripciones() {
    const { data } = await supabase.from('inscripciones').select('*').order('id')
    if (data) setInscripciones(data)
  }

  async function fetchAlumnos() {
    const { data } = await supabase.from('alumnos').select('id, nombre')
    if (data) setAlumnos(data)
  }

  async function fetchMaterias() {
    const { data } = await supabase.from('materias').select('id, nombre')
    if (data) setMaterias(data)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!alumnoId || !materiaId) return

    await supabase.from('inscripciones').insert({ 
      alumno_id: parseInt(alumnoId), 
      materia_id: parseInt(materiaId) 
    })
    
    setAlumnoId('')
    setMateriaId('')
    fetchInscripciones()
  }

  async function handleDelete(id: number) {
    await supabase.from('inscripciones').delete().eq('id', id)
    fetchInscripciones()
  }

  function getAlumnoNombre(id: number) {
    return alumnos.find(a => a.id === id)?.nombre || 'N/A'
  }

  function getMateriaNombre(id: number) {
    return materias.find(m => m.id === id)?.nombre || 'N/A'
  }

  return (
    <div className="crud-container">
      <h2>Inscripciones</h2>
      <form className="form" onSubmit={handleSubmit}>
        <select value={alumnoId} onChange={e => setAlumnoId(e.target.value)}>
          <option value="">Seleccionar Alumno</option>
          {alumnos.map(alumno => (
            <option key={alumno.id} value={alumno.id}>{alumno.nombre}</option>
          ))}
        </select>
        <select value={materiaId} onChange={e => setMateriaId(e.target.value)}>
          <option value="">Seleccionar Materia</option>
          {materias.map(mat => (
            <option key={mat.id} value={mat.id}>{mat.nombre}</option>
          ))}
        </select>
        <button type="submit">Inscribir</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Alumno</th>
            <th>Materia</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {inscripciones.map(insc => (
            <tr key={insc.id}>
              <td>{insc.id}</td>
              <td>{getAlumnoNombre(insc.alumno_id)}</td>
              <td>{getMateriaNombre(insc.materia_id)}</td>
              <td className="actions">
                <button className="btn-delete" onClick={() => handleDelete(insc.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
