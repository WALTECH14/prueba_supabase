import { useState, useEffect } from 'react'
import { supabase } from '../supabase'

interface Profesor {
  id: number
  nombre: string
  especialidad: string
  email: string
}

export default function Profesores() {
  const [profesores, setProfesores] = useState<Profesor[]>([])
  const [nombre, setNombre] = useState('')
  const [especialidad, setEspecialidad] = useState('')
  const [email, setEmail] = useState('')
  const [editId, setEditId] = useState<number | null>(null)

  useEffect(() => {
    fetchProfesores()
  }, [])

  async function fetchProfesores() {
    const { data } = await supabase.from('profesores').select('*').order('id')
    if (data) setProfesores(data)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!nombre || !especialidad || !email) return

    if (editId) {
      await supabase.from('profesores').update({ nombre, especialidad, email }).eq('id', editId)
      setEditId(null)
    } else {
      await supabase.from('profesores').insert({ nombre, especialidad, email })
    }
    
    setNombre('')
    setEspecialidad('')
    setEmail('')
    fetchProfesores()
  }

  async function handleDelete(id: number) {
    await supabase.from('profesores').delete().eq('id', id)
    fetchProfesores()
  }

  function handleEdit(prof: Profesor) {
    setNombre(prof.nombre)
    setEspecialidad(prof.especialidad)
    setEmail(prof.email)
    setEditId(prof.id)
  }

  return (
    <div className="crud-container">
      <h2>Profesores</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} />
        <input placeholder="Especialidad" value={especialidad} onChange={e => setEspecialidad(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <button type="submit">{editId ? 'Actualizar' : 'Agregar'}</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Especialidad</th>
            <th>Email</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {profesores.map(prof => (
            <tr key={prof.id}>
              <td>{prof.id}</td>
              <td>{prof.nombre}</td>
              <td>{prof.especialidad}</td>
              <td>{prof.email}</td>
              <td className="actions">
                <button className="btn-edit" onClick={() => handleEdit(prof)}>Editar</button>
                <button className="btn-delete" onClick={() => handleDelete(prof.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
