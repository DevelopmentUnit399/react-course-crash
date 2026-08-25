import './Modal.css'

function Modal({ title, onModalCancel, onModalConfirm }) {

    return (<>
  <div className="modal">
    <p className="modal__title">{title}</p>
    <div className="modal__buttons">
      <button className="btn btn__cancel" onClick={onModalCancel}>Cancel</button>
      <button className="btn" onClick={onModalConfirm}>Confirm</button>
    </div>
  </div>
  <div className="backdrop" />
</>)
}

export default Modal