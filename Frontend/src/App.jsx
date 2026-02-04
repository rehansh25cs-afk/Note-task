import { useEffect, useState } from 'react'
import axios from "axios"

function App() {

  const [title, settitle] = useState("")
  const [description, setDescription] = useState("")

  function submitHandler(e) {
    e.preventDefault()

    axios.post("http://localhost:3000/api/notes", {
      title: title,
      description: description
    }).then(() => {
      getNotes()
      settitle("")
      setDescription("")
    })
  }


  const [notes, setNotes] = useState([{}])

  function getNotes() {
    axios.get("http://localhost:3000/api/notes")
      .then(res => {
        setNotes(res.data.notes)

      })
  }

  useEffect(() => {
    getNotes()
  }, [])

  function deleteHandler(noteid) {
    axios.delete(`http://localhost:3000/api/notes/${noteid}`).then(() => {
      getNotes()
    }).catch(err => {
      console.error("Delete failed:", err)
    })
  }


  return (
    <>


      <div className="input">
        <form onSubmit={submitHandler}>
          <input type="text" value={title} onChange={(e) => {
            settitle(e.target.value)
          }} placeholder='Title' />
          <input type="text" value={description} onChange={(e) => {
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
                }}>delete</button>
              </div>
            )
          })
        }
      </div>

      </>
      )
}

export default App
