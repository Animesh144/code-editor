import "./createPlaygroundModal.scss";
import { useContext } from "react";
import { ModalContext } from "../ModalProvider";
import { PlaygroundContext } from "../PlaygroundProvider";
import { styles } from "./CreateFolderModal";

export const UpdateFolderTitleModal = () => {
    const {closeModal, modalPayload} = useContext(ModalContext);
    const { editFolderTitle } = useContext(PlaygroundContext); 

    const onSubmitModal = (e) => {
        e.preventDefault();
        const folderName = e.target.folderName.value;
        editFolderTitle(folderName, modalPayload  );
        closeModal(); 
    }
    
    return <div className="modal-container">
        <form className="modal-body" onSubmit={onSubmitModal}>
            <span onClick={closeModal} className="material-symbols-outlined close">close</span>
            <h1>Update Folder Title</h1>
            <div style={styles.inputContainer}>
                <input required  name="folderName" style={styles.input} placeholder="Enter Folder Name"></input>
                <button style={styles.btn} type="submit">Update Folder Title</button>
            </div>
         </form>
    </div>
}