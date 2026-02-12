import { useState, useEffect } from 'react'
import { supabase } from '../supabase'

interface Materia {
  id: number
  nombre: string
  creditos: number
  profesor_id: number
}

interface Profesor {
  id: number
  nombre: string
}

export default function Materias() {
  const [materias, setMaterias] = useState<Materia[]>([])
  const [profesores, setProfesores] = useState<Profesor[]>([])
  const [nombre, setNombre] = useState('')
  const [creditos, setCreditos] = useState('')
  const [profesorId, setProfesorId] = useState('')
  const [editId, setEditId] = useState<number | null>(null)

  useEffect(() => {
    fetchMaterias()
    fetchProfesores()
  }, [])

  async function fetchMaterias() {
    const { data } = await supabase.from('materias').select('*').order('id')
    if (data) setMaterias(data)
  }

  async function fetchProfesores() {
    const { data } = await supabase.from('profesores').select('id, nombre')
    if (data) setProfesores(data)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!nombre || !creditos || !profesorId) return

    if (editId) {
      await supabase.from('materias').update({ 
        nombre, 
        creditos: parseInt(creditos), 
        profesor_id: parseInt(profesorId) 
      }).eq('id', editId)
      setEditId(null)
    } else {
      await supabase.from('materias').insert({ 
        nombre, 
        creditos: parseInt(creditos), 
        profesor_id: parseInt(profesorId) 
      })
    }
    
    setNombre('')
    setCreditos('')
    setProfesorId('')
    fetchMaterias()
  }

  async function handleDelete(id: number) {
    await supabase.from('materias').delete().eq('id', id)
    fetchMaterias()
  }

  function handleEdit(mat: Materia) {
    setNombre(mat.nombre)
    setCreditos(mat.creditos.toString())
    setProfesorId(mat.profesor_id.toString())
    setEditId(mat.id)
  }

  function getProfesorNombre(id: number) {
    return profesores.find(p => p.id === id)?.nombre || 'N/A'
  }

  return (
    <div className="crud-container">
      <h2>Materias</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} />
        <input placeholder="Créditos" type="number" value={creditos} onChange={e => setCreditos(e.target.value)} />
        <select value={profesorId} onChange={e => setProfesorId(e.target.value)}>
          <option value="">Seleccionar Profesor</option>
          {profesores.map(prof => (
            <option key={prof.id} value={prof.id}>{prof.nombre}</option>
          ))}
        </select>
        <button type="submit">{editId ? 'Actualizar' : 'Agregar'}</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Créditos</th>
            <th>Profesor</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {materias.map(mat => (
            <tr key={mat.id}>
              <td>{mat.id}</td>
              <td>{mat.nombre}</td>
              <td>{mat.creditos}</td>
              <td>{getProfesorNombre(mat.profesor_id)}</td>
              <td className="actions">
                <button className="btn-edit" onClick={() => handleEdit(mat)}>Editar</button>
                <button className="btn-delete" onClick={() => handleDelete(mat.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
