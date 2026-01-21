import React, { useState } from 'react'
import Card from './components/Card'

const App = () => {

  const [name, setName] = useState('')
  const [imageURL, setImageURL] = useState('')
  const [role, setRole] = useState('')
  const [desc, setDesc] = useState('')

  const [allUser, setAllUser] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    // const oldUsers= [...allUser]
    // oldUsers.push({name,imageURL,role,desc})
    // console.log(oldUsers);
    
    // setAllUser(oldUsers)

    setAllUser([...allUser, {name,imageURL,role,desc}])
    
    setName('')
    setImageURL('')
    setRole('')
    setDesc('')
  }

  const removeHandler = (idx) => {

    const copyUser = [...allUser]
    copyUser.splice(idx,1)
    setAllUser(copyUser)
  }

  return (
    <div className='h-screen bg-black text-white'>
      <form className='flex flex-wrap gap-6 p-5'
        onSubmit={(e) => {
          submitHandler(e)
        }}>

        <input className='border-2 rounded px-3 py-3 h-13 w-[48%] text-xl font-semibold'
          required
          type="text"
          placeholder='Enter your name'
          value={name}
          onChange={(e) => {
            setName(e.target.value)
          }} />

        <input className='border-2 rounded px-3 py-3 h-13 w-[48%] text-xl font-semibold '
          required
          type="text"
          placeholder='Image URL'
          value={imageURL}
          onChange={(e) => {
            setImageURL(e.target.value)
          }} />

        <input className='border-2 rounded px-3 py-3 h-13 w-[48%] text-xl font-semibold '
          required
          type="text"
          placeholder='Enter Role'
          value={role}
          onChange={(e) => {
            setRole(e.target.value)
          }} />

        <input className='border-2 rounded px-3 py-3 h-13 w-[48%] text-xl font-semibold '
          required
          type="text"
          placeholder='Enter Description'
          value={desc}
          onChange={(e) => {
            setDesc(e.target.value)
          }} />

        <button className='bg-emerald-700 active:scale-95 cursor-pointer py-2 px-4 w-[98%] h-13 rounded text-2xl font-semibold'>Create User</button>
      </form>

      <div className='flex flex-wrap gap-10 py-3'>
        {allUser.map(function(elem,idx) {
          return <Card key={idx} elem={elem} idx={idx} removeHandler={removeHandler}/>
        })}
      </div>
    </div>
  )
}

export default App
