import { createContext, useEffect, useState } from "react";
import { v4 } from "uuid";
export const PlaygroundContext = createContext();

const initialData = [
    {
        id: v4(),
        title: 'Folder',
        files:[
            {
                id: v4(),
                title: 'DSA',
                files:[
                    {
                        id: v4(),
                        title: 'index',
                        language: 'java',
                        code: 'System.out.println("Hello World")'
                    }
                ]
            },
            {
                id: v4(),
                title: 'frontend ',
                files:[
                    {
                        id: v4(),
                        title: 'index', 
                        language: 'python',
                        code: 'print("Hello World")'
                    }
                ]
            }

        ]
    }
]
export  const defaultCodes = {
    'cpp': `#include <iostream>
using namespace std;

int main() {
    cout << "Hello World!" << endl;
    return 0;
}`,
    'java': `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello World!");
    }
}`,
    'javascript': `console.log("Hello World!");`,
    'python': `print("Hello World!")`
    
}
export const PlaygroundProvider = ({children}) => {
    const [folders, setFolders] = useState(()=> {
        const localData = localStorage.getItem('data');
        if(localData) {
            return JSON.parse(localData);
        } 
        return initialData;
    });

    const createNewPlayground = (newPlayground) => {
        const { folderName, fileName, language } = newPlayground;
        const newFolders = [...folders];
        newFolders.push({
            id: v4(),
            title: folderName,
            files: [
                {
                    id: v4(),
                    title: fileName,
                    language,
                    code: defaultCodes[language]
                }
            ]
        })
        localStorage.setItem('data', JSON.stringify(newFolders));
        setFolders(newFolders);
    };
    
    const  createNewFolder = (folderName) => {
        const newFolder = {
            id: v4(),
            title: folderName,
            files: []
        };
        const allFolders = [...folders, newFolder];
        localStorage.setItem('data', JSON.stringify(allFolders));
        setFolders(allFolders );
    };

    const deleteFolder = (id) => { 
        const updatedFolders = folders.filter(folder => folder.id !== id);
        localStorage.setItem('data', JSON.stringify(updatedFolders));
        setFolders(updatedFolders);
    };

    const editFolderTitle =  (newFolderTitle, id) => {
        const updatedFolders = folders.map(folder => {
            if(folder.id === id) {
                folder.title =  newFolderTitle
            }
            return folder;
        })
        localStorage.setItem('data', JSON.stringify(updatedFolders));
        setFolders(updatedFolders);
    };
    
    const editFileTitle = (newFileTitle, folderId, fileId) => {
        const copiedFolders = [...folders];
        for(let i=0; i<copiedFolders.length; i++) {
            if(copiedFolders[i].id === folderId) {
                for(let j=0; j<copiedFolders[i].files.length; j++) {
                    if(copiedFolders[i].files[j].id === fileId) {
                        copiedFolders[i].files[j].title = newFileTitle;
                        break;
                    }
                }
                break;
            }
        }
        localStorage.setItem('data', JSON.stringify(copiedFolders));
        setFolders(copiedFolders); 
    };

    const deleteFile = (folderId, fileId) => {
        const copiedFolders = [...folders];
        for(let i=0; i<copiedFolders.length; i++) {
            if(copiedFolders[i].id === folderId) {
                const files = copiedFolders[i].files.filter(file => file.id !== fileId);
                copiedFolders[i].files = files;
                break;
            }
        }
        localStorage.setItem('data', JSON.stringify(copiedFolders));
        setFolders(copiedFolders); 
    }  

    const createPlayground = (folderId, file) => {
        const copiedFolders = [...folders];
        for(let i=0; i<copiedFolders.length; i++) {
            if(copiedFolders[i].id === folderId) {
                copiedFolders[i].files.push(file);
                break;
            }
        }
        localStorage.setItem('data', JSON.stringify(copiedFolders));
        setFolders(copiedFolders);
    }
    const getDefaultCode = (fileId, folderId) => {
        for(let i=0; i<folders.length; i++) {
            if(folders[i].id === folderId) {
                for(let j=0; j<folders[i].files.length; j++) {
                    if(folders[i].files[j].id === fileId) {
                        return folders[i].files[j].code;
                    }
                }
            }
        }
    }

    const updateLanguage = (fileId, folderId, newLanguage) => {
        const newFolders = [...folders];
        for(let i=0; i<newFolders.length; i++) {
            if(newFolders[i].id === folderId) {
                for(let j=0; j<newFolders[i].files.length; j++) {
                    if(newFolders[i].files[j].id === fileId) {
                        newFolders[i].files[j].code = defaultCodes[newLanguage];
                        newFolders[i].files[j].language = newLanguage;
                        break;
                    }
                }
            }
        }
        localStorage.setItem('data', JSON.stringify(newFolders));
        setFolders(newFolders);
    }

    const getLanguage = (fileId, folderId) => {
        for(let i=0; i<folders.length; i++) {
            if(folders[i].id === folderId) {
                for(let j=0; j<folders[i].files.length; j++) {
                    if(folders[i].files[j].id === fileId) {
                        return folders[i].files[j].language;
                    }
                }
            }
        }
    }

    const saveCode = (fileId, folderId, newCode) => {
        const newFolders = [...folders];
        for(let i=0; i<newFolders.length; i++) {
            if(newFolders[i].id === folderId) {
                for(let j=0; j<newFolders[i].files.length; j++) {
                    if(newFolders[i].files[j].id === fileId) {
                        newFolders[i].files[j].code = newCode;
                        break;
                    }
                }
            }
        }
        localStorage.setItem('data', JSON.stringify(newFolders));
        setFolders(newFolders);
    }   

    useEffect(() => {
        if(!localStorage.getItem('data')) {
            localStorage.setItem('data', JSON.stringify(folders));
        }
    },[folders])

    const playgroundFeatures = {
        folders,
        createNewPlayground,
        createNewFolder,
        deleteFolder,
        editFolderTitle,
        editFileTitle,
        deleteFile, 
        createPlayground,
        getDefaultCode,
        getLanguage,
        updateLanguage,
        saveCode
    }
    return (
        <PlaygroundContext.Provider value={playgroundFeatures}>
            {children}
        </PlaygroundContext.Provider>
    )
}