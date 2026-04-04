import "./createPlaygroundModal.scss";
import { useContext } from "react";
import { ModalContext } from "../ModalProvider";
import { PlaygroundContext } from "../PlaygroundProvider";

export const CreatePlayGroundModal = () => {
    const modalFeatures = useContext(ModalContext);
    const playgroundFeatures = useContext(PlaygroundContext);
    
    const closeModal = () => {
        modalFeatures.closeModal();
    };
    const onSubmitModal = (e) => {
        e.preventDefault();
        const folderName = e.target.folderName.value;
        const fileName = e.target.fileName.value;
        const language = e.target.language.value;
        playgroundFeatures.createNewPlayground({
            folderName,
            fileName,
            language
        })
        closeModal();
    }
    return <div className="modal-container">
        <form className="modal-body" onSubmit={onSubmitModal}>
            <span onClick={closeModal} className="material-symbols-outlined close">close</span>
            <h1>Create New Playground</h1>
            <div className="item"> 
                <p>Enter Folder Name</p>
                <input type="text" placeholder="Folder Name" name="folderName" required/>
            </div>
            <div className="item">
                <p>Enter Card Name</p>
                <input type="text" placeholder="Card Name" name="fileName" required/>
            </div>
            <div className="item">
                <select name="language" required>
                    <option value="cpp">CPP</option>
                    <option value="java">java</option>
                    <option value="javascript">javascript</option>
                    <option value="python">python</option>
                </select>
                <button type="submit">
                    Create Playground
                </button>
            </div>
        </form>
    </div>
}