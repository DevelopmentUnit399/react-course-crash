import logo from './logo.svg';
import './App.css';
import Todo from './components/Todo.jsx';
import Title from './components/Title.jsx'
import Modal from './components/Modal.jsx'
import React, { useState } from 'react'

function App() {
  const [showModal, setShowModal] = useState(false)
  const [todoId, setTodoId] = useState(0)

  function onTodoDelete() {
    setShowModal(true)
  }

  function onModalCancel() {
    setShowModal(false)
  }

  function onModalConfirm() {
    console.log(onModalConfirm)
  }

  return (
    <>
      <Title />
      <div>
        <input type="text" onChange={(event) => {
          console.log(event.target.value)}} />
        <button>Add todo</button>
      </div>
      <div className="todo__wrapper">
        <Todo onTodoDelete={onTodoDelete} title="Finish Frontend Simplified"/>
        <Todo onTodoDelete={onTodoDelete} title="Finish Interview Section"/>
        <Todo onTodoDelete={onTodoDelete} title="Land a $100k Job"/>
      </div>
      {showModal && <Modal 
      onModalCancel={onModalCancel} 
      onModalConfirm={onModalConfirm} 
      title="Are You Sure You Want To Delete?"/>}
    </>
  );
}

export default App;
