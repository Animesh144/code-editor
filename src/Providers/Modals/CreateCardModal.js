import "./createPlaygroundModal.scss";
import { useContext } from "react";
import { ModalContext } from "../ModalProvider"; 
import { v4 } from "uuid";
import { PlaygroundContext } from "../PlaygroundProvider";
import { defaultCodes } from "../PlaygroundProvider";

export const CreateCardModal = () => {
    const {closeModal, modalPayload} = useContext(ModalContext);
    const {createPlayground} = useContext(PlaygroundContext);
    
    const onSubmitModal = (e) => {
        e.preventDefault();
        const fileName = e.target.fileName.value;
        const language = e.target.language.value;
        
        const file = {
            id: v4(),
            title: fileName,
            language,
            code: defaultCodes[language]
        }
        createPlayground(modalPayload, file);
        closeModal(); 
    }

    return <div className="modal-container">
        <form className="modal-body" onSubmit={onSubmitModal}>
            <span className="material-symbols-outlined close" onClick={closeModal} >close</span>
            <h1>Create New Playground</h1>
            <div className="item">
                <input type="text" placeholder="Enter Card Name" name="fileName" required/>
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