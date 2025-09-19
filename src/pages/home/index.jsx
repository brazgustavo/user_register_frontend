import './style.css'
import { useEffect, useState, useRef } from 'react'
import Trash from '../../assets/trash.svg'
import api from '../../services/api.js'

function Home() {

  const [users, setUsers] = useState([])

  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()

  async function getUsers(){
    try {
      const usersFromApi = await api.get('/usuarios')
      setUsers(usersFromApi.data)
      console.log('Users fetched:', usersFromApi.data)
    } catch (error) {
      console.error('Error fetching users:', error)
    }
  }

    async function deleteUsers(id){
      await api.delete(`/usuarios/${id}`)
      getUsers()
  }

async function createUsers() {
  await api.post('/usuarios', {
    name: inputName.current.value,
    age: inputAge.current.value,
    email: inputEmail.current.value
  })

  // Limpa os inputs
  inputName.current.value = ""
  inputAge.current.value = ""
  inputEmail.current.value = ""

  getUsers()
}

  useEffect(()=>{
    getUsers()
  },[])

  return (
      <div className='container'>
        <form>
          <h1> Cadastro de Usuarios </h1>
          <input placeholder='Digite seu nome' name='nome' type='text' ref={inputName}/>
          <input placeholder='Digite sua idade' name='idade' type='number' ref={inputAge}/>
          <input placeholder='Digite seu email' name='email' type='email' ref={inputEmail}/>
          <button type='button' onClick={createUsers}>Cadastrar</button>
        </form>
        {users.map(user =>(
          <div key={user.id} className='card'>
          <div>
            <p>Nome:{user.name} </p>
            <p>Idade: {user.age} </p>
            <p>Email: {user.email} </p>
          </div>
          <button onClick={() =>deleteUsers(user.id)}>
            <img src={Trash}/>
          </button>
        </div>
        ))}
        
      </div>
  )
}

export default Home
