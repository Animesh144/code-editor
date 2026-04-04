import { Modal } from "../../Providers/Modals/Modal"
import "./index.scss"
import { useContext } from "react";
import { modalContants, ModalContext } from "../../Providers/ModalProvider";
import { RightComponent } from "./RightComponent" 

export const HomeScreen = () => {
    const modelFeatures = useContext(ModalContext);

    const openCreatePlaygroundModal = () => {
        modelFeatures?.openModal(modalContants.CREATE_PLAYGROUND);
    }
    return <div className="home-container">
        <div className="left-container">
            <div className="items-container">
                <img src="logo.png" alt="logo" />   
                <h1>Accijob</h1>
                <h2>Code.Compiler.Debug</h2>
                <button onClick={openCreatePlaygroundModal}>
                    <span className="material-icons">
                        add
                    </span>
                    <span>Create Playground</span>
                </button>
            </div>
        </div>
        <RightComponent />
        <Modal />
    </div>
} 