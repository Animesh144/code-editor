import { useContext } from "react";
import { modalContants, ModalContext } from "../ModalProvider";
import { CreatePlayGroundModal } from "./CreatePlayGroundModal";
import { CreateFolderModal } from "./CreateFolderModal";
import { UpdateFolderTitleModal } from "./UpdateFolderTitleModal";
import { UpdateFileTitleModal } from "./UpdateFileTitleModal";
import { CreateCardModal } from "./CreateCardModal";
 
export const Modal = () => {
    const modalFeatures = useContext(ModalContext);
    return <>
        {modalFeatures?.activeModal === modalContants.CREATE_PLAYGROUND && <CreatePlayGroundModal />}
        {modalFeatures?.activeModal === modalContants.CREATE_FOLDER && <CreateFolderModal />}
        {modalFeatures?.activeModal === modalContants.UPDATE_FOLDER_TITLE && <UpdateFolderTitleModal />}
        {modalFeatures?.activeModal === modalContants.UPDATE_FILE_TITLE && <UpdateFileTitleModal />}
        {modalFeatures?.activeModal === modalContants.CREATE_CARD && <CreateCardModal />}   
    </>
 }