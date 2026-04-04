import { useContext } from "react"
import "./createPlaygroundModal.scss"
import { ModalContext } from "../ModalProvider"
import { PlaygroundContext } from "../PlaygroundProvider"

export const CreateFolderModal = () => {
    const modalFeatures = useContext(ModalContext);
    const { createNewFolder } = useContext(PlaygroundContext); 

    const onSubmitModal = (e) => {
        e.preventDefault();
        const folderName = e.target.folderName.value;
         createNewFolder(folderName);
        closeModal(); 
    }
    const closeModal = () => {
        modalFeatures.closeModal();
    }
    
    return <div className="modal-container">
         <form className="modal-body" onSubmit={onSubmitModal}>
            <span onClick={closeModal } className="material-symbols-outlined close">close</span>
            <h1>Create New Folder</h1>
            <div style={styles.inputContainer}>
                <input name="folderName" style={styles.input} placeholder="Enter Folder Name"></input>
                <button style={styles.btn} type="submit">Create Folder</button>
            </div>
         </form>
    </div>
}
export const styles = {
    inputContainer: {
        display: 'flex',
        gap: 10, 
    },
    input: {
        flexGrow: 1,
        padding: 10,
    },
    btn: {  
        padding: 10, 
        backgroundColor: '#111010',
        border: 'none',
        borderRadius: 5,
        color: 'white',
    }
}