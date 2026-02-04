import { useEffect, useState } from 'react'
import axios from "axios"

function App() {

  const [title, settitle] = useState("")
  const [description, setDescription] = useState("")

  function submitHandler(e) {
    e.preventDefault()

    axios.post("https://note-task-7014.onrender.com/api/notes", {
      title: title,
      description: description
    }).then(() => {
      getNotes()
      settitle("")
      setDescription("")
    })
  }


  const [notes, setNotes] = useState([])

  function getNotes() {
    axios.get("https://note-task-7014.onrender.com/api/notes")
      .then(res => {
        setNotes(res.data.notes)

      })
  }

  useEffect(() => {
    if(notes){
      getNotes()
    }
  }, [])

  function deleteHandler(noteid) {
    axios.delete(`https://note-task-7014.onrender.com/api/notes/${noteid}`).then(() => {
      getNotes()
    }).catch(err => {
      console.error("Delete failed:", err)
    })
  }


  return (
    <>


      <div className="input">

        <form onSubmit={submitHandler}>

          <input type="text" required value={title} onChange={(e) => {
            settitle(e.target.value)
          }} placeholder='Title' />
          
          <input type="text" required value={description} onChange={(e) => {
            setDescription(e.target.value)
          }} placeholder='Description' />
          
          <button>Make note</button>

        </form>
      </div>

      <div className="notes">
        {
          notes.map((e, idx) => {
            return (
              <div key={idx} className="note">

                <h3>{e.title}</h3>
                <p>{e.description}</p>
                <button onClick={()=>{
                  deleteHandler(e._id)
                }}>Delete</button>
              </div>
            )
          })
        }
      </div>

      </>
      )
}

export default App
