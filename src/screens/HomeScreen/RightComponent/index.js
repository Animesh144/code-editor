import "./index.scss"
import { useContext } from "react";
import { PlaygroundContext } from "../../../Providers/PlaygroundProvider";
import { modalContants, ModalContext } from "../../../Providers/ModalProvider"; 
import { useNavigate } from "react-router-dom";

const Folder = ({folderTitle, cards, folderId}) => {
    const { deleteFolder, deleteFile } = useContext(PlaygroundContext);
    const { openModal, setModalPayload  } = useContext(ModalContext);
    const naviagte = useNavigate();

    const onDeleteFolder = () => {
        deleteFolder(folderId);
    }
    const onEditFolderTitle = () => {
        openModal(modalContants.UPDATE_FOLDER_TITLE);
        setModalPayload(folderId);
    }
    const openCreateCardModal = () => {
        openModal(modalContants.CREATE_CARD);
        setModalPayload(folderId);
    }
    return (
        <div className="folder-container">  
            <div className="folder-header">
               <div className="folder-header-item">
                    <span className="material-symbols-outlined" style={{color: "#FFCA29"}}>folder</span>
                    <span>{folderTitle }</span>
               </div> 
               <div className="folder-header-item">
                    <span className="material-symbols-outlined" onClick={onDeleteFolder}>delete</span>
                    <span className="material-symbols-outlined" onClick={onEditFolderTitle}>edit</span>
                    <button onClick={openCreateCardModal}>
                        <span className="material-symbols-outlined">add</span>
                        <span>New Playground</span>
                    </button>
               </div>
            </div>
            <div className="cards-container">
                {
                    cards?.map((file, index) => {
                        const onEditFileTitle = () => {
                            setModalPayload({fileId: file?.id, folderId: folderId});
                            openModal(modalContants.UPDATE_FILE_TITLE);
                        } 
                        const ondeleteFile = () => {
                            deleteFile(folderId, file?.id);
                        }
                        const navigateToPlaygroundScreen = () => {
                            naviagte(`/playground/${file?.id}/${folderId}`); 
                        }
                        return (
                            <div className="card" key={index} onClick={navigateToPlaygroundScreen}>
                                <img src="logo.png" alt="Logo" />
                                <div className="title-container">
                                    <span>{file?.title}</span>
                                    <span>Language: {file?.language || file?.langauge || "unknown"}</span>
                                </div>
                                <div className="card-item" style={{display:'flex', gap:'10px'}}>
                                    <span className="material-symbols-outlined" onClick={ondeleteFile}>delete</span>
                                    <span className="material-symbols-outlined" onClick={onEditFileTitle } >edit</span>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    );
}

export const RightComponent = () => {
    const { folders } = useContext(PlaygroundContext);
    const modalFeatures = useContext(ModalContext);

    const openCreateNewFolderModal = () => {
        modalFeatures.openModal(modalContants.CREATE_FOLDER);
    }

    return <div className="right-container">
        <div className="header">
            <div className="title"> <span>My </span>Playground</div>
            <button className="add-folder" onClick={openCreateNewFolderModal}>
                <span className="material-symbols-outlined">add</span>      
                <span>New Folder</span>
            </button>
        </div>
        {
            folders?.map((folder, index) => {
                return <Folder key={index} folderTitle={folder?.title} cards={folder?.files} folderId={folder?.id } />
            })
        }
    </div>
}