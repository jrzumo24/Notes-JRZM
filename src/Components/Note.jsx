const Note =({note, cambiarImportancia}) => {
    const label = note.important
    ? 'Cambiar NO importante' : 'Cambiar a importante'
    return(
    <li>
    {note.content}
    <button onClick={cambiarImportancia}>{label}</button>
    </li>
    )
}



export default Note