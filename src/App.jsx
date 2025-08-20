import { useState } from 'react'
import './App.css'

function UserCard(props) {
const user = props.user;

// if (user.isAdmin) {
//   return (<div className='user-card admin-card'> <img src={user.imgUrl} alt={user.name} /> {user.name} (Admin), {user.age}, {user.email}</div>)
// }

return (<div className={user.isAdmin ? 'user-card admin-card' : 'user-card' }>
  <img src={user.imgUrl} alt={user.name} />
  <p>Name: <br />{user.name} {user.isAdmin ? 'Admin' : ''}</p>
  <p>Age: <br />{user.age}</p>
  <p>Email: <br />{user.email}</p>
</div>)

// {user.isAdmin ? ifTrue() : ifFalse() }

// return ( <div className="user-card">
//   <img src={user.imgUrl} alt={user.name}/>
//   <hr />
//   <p>Name: <br /> {user.name}</p>
//   <p>Email: <br /> {user.email}</p>
//   <p>Age: <br /> {user.age}</p>
// </div>);
}

function App() {

  const users = [
    {id: 1, imgUrl: "https://placehold.co/150x150", name: "Flisa", email: "flisa.hedenhos@gmail.com", age: 20, isAdmin: true},
    {id: 2, imgUrl: "https://placehold.co/150x150", name: "Jane", email: "jane.doe@hotmail.com", age: 27, isAdmin: false},
    {id: 3, imgUrl: "https://placehold.co/150x150", name: "Sciel", email: "sciel.32@gmail.com", age: 32, isAdmin: false},
    {id: 4, imgUrl: "https://placehold.co/150x150", name: "Lune", email: "lune.32@mail.com", age: 32, isAdmin: false},
  ];

  return (
    <>
    <h1>Users:</h1>

    {users.map( user => <UserCard key={user.id} user={user} />)}
    </>
  )
}

export default App
