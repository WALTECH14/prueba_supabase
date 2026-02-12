import { useState, useEffect } from 'react'
import { supabase } from '../supabase'

interface Alumno {
  id: number
  nombre: string
}

export default function Alumnos() {
  const [alumnos, setAlumnos] = useState<Alumno[]>([])
  const [nombre, setNombre] = useState('')
  const [editId, setEditId] = useState<number | null>(null)

  useEffect(() => {
    fetchAlumnos()
  }, [])

  async function fetchAlumnos() {
    const { data } = await supabase.from('alumnos').select('*').order('id')
    if (data) setAlumnos(data)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!nombre) return

    if (editId) {
      await supabase.from('alumnos').update({ nombre }).eq('id', editId)
      setEditId(null)
    } else {
      await supabase.from('alumnos').insert({ nombre })
    }
    
    setNombre('')
    fetchAlumnos()
  }

  async function handleDelete(id: number) {
    await supabase.from('alumnos').delete().eq('id', id)
    fetchAlumnos()
  }

  function handleEdit(alumno: Alumno) {
    setNombre(alumno.nombre)
    setEditId(alumno.id)
  }

  return (
    <div className="crud-container">
      <h2>Alumnos</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} />
        <button type="submit">{editId ? 'Actualizar' : 'Agregar'}</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {alumnos.map(alumno => (
            <tr key={alumno.id}>
              <td>{alumno.id}</td>
              <td>{alumno.nombre}</td>
              <td className="actions">
                <button className="btn-edit" onClick={() => handleEdit(alumno)}>Editar</button>
                <button className="btn-delete" onClick={() => handleDelete(alumno.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
