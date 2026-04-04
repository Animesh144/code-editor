import "./createPlaygroundModal.scss";
import { useContext } from "react";
import { ModalContext } from "../ModalProvider";
import { PlaygroundContext } from "../PlaygroundProvider";
import { styles } from "./CreateFolderModal"; 

export const  UpdateFileTitleModal = () => {
    const {closeModal, modalPayload} = useContext(ModalContext);
    const { editFileTitle } = useContext(PlaygroundContext);

    const onSubmitModal = (e) => {
        e.preventDefault();
        const fileName = e.target.fileName.value;
        editFileTitle(fileName, modalPayload.folderId, modalPayload.fileId);
        closeModal(); 
    }
     
    return <div className="modal-container">
        <form className="modal-body" onSubmit={onSubmitModal}>
            <span onClick={closeModal} className="material-symbols-outlined close">close</span>
            <h1>Update File Title</h1>
            <div style={styles.inputContainer}>
                <input required  name="fileName" style={styles.input} placeholder="Enter File Name"></input>
                <button style={styles.btn} type="submit">Update File Title</button>
            </div>
        </form>
    </div>
}