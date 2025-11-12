import Note from "./Components/Note"
import { useState, useEffect} from "react"
import noteService from "./services/note"
import Notification from "./Components/Notification"


const App = (props) => {
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState('')
  const [showAll, setShowAll] = useState(true)
  const [mensaje, setMensaje] = useState(null)


  useEffect( () => {
    noteService
      .getAll()
      .then(data => {
        setNotes(data)
      })
  }, [])

  const notes2 = showAll
  ? notes
  : notes.filter(x => x.important === true)

  const addNote = (event) =>{
    event.preventDefault()
    if (newNote === '') {
      alert('La nota no debe estar vacia')
      return
    }
    console.log('Boton presionado');
    const obj = {
      content: newNote,
      important: Math.random()>0.5
    }
   noteService
   .create(obj)
   .then(data => {
    setNotes(notes.concat(data))
    setNewNote('')
   })
  }
  const handleNoteChange = (event) => {
    console.log(event.target.value);
    setNewNote(event.target.value)
    
  }
  const cambiarImportancia = (id) => {
    const note = notes.find(x => x.id === id)
    const note2 = {...note,important:!note.important}
    noteService
      .update(id,note2)
      .then(data => {
        setNotes(notes.map(x => x.id != id ? x:data))
      })
      .catch( error => {
        setMensaje(`la nota '${note.content}'ya fue borrada del servidor`)
        setTimeout(() => {
          setMensaje(null)
        },  3000);
      })
  }
  return (
    <div>
      <h1>Notas</h1>
      <Notification mensaje={mensaje}/>
      <div>
        <button  className='boton2' onClick={() => setShowAll(!showAll)}>
          mostrar {showAll? 'importante' : 'Todos'}
        </button>
      </div>
      <ul>
       {notes2.map(x => 
       <Note 
       key = {x.id} 
       note={x}
       cambiarImportancia={()=>cambiarImportancia(x.id)}
       />)}
      </ul>
      <form onSubmit={addNote}>
        <input value={newNote} onChange={handleNoteChange}/>
        <button className="boton2" type="submit">Agregar</button>
      </form>
    </div>
  )
}

export default App