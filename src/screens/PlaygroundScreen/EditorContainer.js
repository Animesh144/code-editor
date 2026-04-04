import "./EditorContainer.scss";
import { Editor } from "@monaco-editor/react";
import { useState, useRef, useContext } from "react";
import { PlaygroundContext } from "../../Providers/PlaygroundProvider";
import { makeSubmission } from "./service";
 
const editorOptions = {
    fontSize: 16,
    wordWrap: "on",
}
const fileExtensionMapping = {
    cpp: "cpp",
    java: "java",
    javascript: "js",
    python: "py"
}
export const EditorContainer = ({ fileId, folderId, runCode }) => {
    const { getDefaultCode, getLanguage, updateLanguage, saveCode } = useContext(PlaygroundContext)
    const [code, setCode] = useState(() => {
        return getDefaultCode(fileId, folderId);
    });
    const [language, setLanguage] = useState(() => {
        return getLanguage(fileId, folderId);
    });
    const [theme, setTheme] = useState("vs-dark");
    const codeRef = useRef(code);
    const [isFullScreen, setIsFullScreen] = useState(false);

    const onChangeCode = (newCode) => {
        codeRef.current = newCode;
    }
    const onUploadCode = (event) => {
        const file = event.target.files[0];
        const fileType = file.type.includes("text")
        if(fileType) {  
            const fileReader = new FileReader();
            fileReader.readAsText(file);
            fileReader.onload = function(value){
                const importedCode = value.target.result;
                setCode(importedCode);
                codeRef.current = importedCode;
            }
        }else{
            alert("Please upload a valid code file");
        }
    }
    const exportCode = () => {
        const codeValue = codeRef.current?.trim();
        if(!codeValue) {
            alert("Code editor is empty. Please write some code to export.");
            return;
        }
        const codeBlob = new Blob([codeValue], {type: "text/plain"});
        const downloadUrl = URL.createObjectURL(codeBlob);
        const link = document.createElement("a");   
        link.href = downloadUrl;
        link.download = `code.${fileExtensionMapping[language] || "txt"}`;
        link.click();
    }
    const onChangeLanguage = (e) => {
        updateLanguage(fileId, folderId, e.target.value);
        const newCode = getDefaultCode(fileId, folderId, e.target.value);
        setCode(newCode);
        codeRef.current = newCode;
        setLanguage(e.target.value);
    }
    const onChangeTheme = (e) => {
        setTheme(e.target.value );
    }
    const updateSaveCode = () => {
        saveCode(fileId, folderId, codeRef.current);
        alert("Code saved successfully!");
    }
    const fullScreen = () => {
        setIsFullScreen(!isFullScreen);
    }

    const onRunCode = () => {
        runCode(codeRef.current, language);
    }
    return <div className="root-editor-container" style={isFullScreen ?  styles.fullScreen : {}}>
        <div className="editor-header">
             <div className="editor-left-container">
                <b className="editor-title">{"Title of the card"}</b>
                <span className="material-symbols-outlined" style={{cursor: 'pointer'}}>edit</span>
                <button onClick={updateSaveCode}>Save code</button>
             </div>
             <div className="editor-right-container">
                <select onChange={onChangeLanguage} value={language}>
                    <option value="cpp">CPP</option>
                    <option value="javascript">JavaScript</option>
                    <option value="java">Java</option>
                    <option value="python">Python</option>
                </select>
                <select onChange={onChangeTheme} value={theme}>
                    <option value="vs-dark">vs-dark</option>
                    <option value="vs-light">vs-light</option>
                </select>
             </div>
        </div>
        <div className="editor-body">
            <Editor
                height="100%"
                width="100%"
                language={language}
                theme={theme}
                options={editorOptions}
                onChange={onChangeCode}
                value={code}
            />
        </div>
        <div className="editor-footer">
            <button className="btn" onClick={fullScreen}>
                <span className="material-symbols-outlined">fullscreen</span>
                <span>{isFullScreen ? "Exit Full Screen" : "Full Screen"}</span>
            </button>
            <label htmlFor="import-code" className="btn">
                <span className="material-symbols-outlined">upload_file</span>
                <span>Import Code</span>
            </label>
            <input type="file" id="import-code" style={{display:'none'} } onChange={onUploadCode}></input>
            <button className="btn" onClick={exportCode}>
                <span className="material-symbols-outlined">download</span>
                <span>Export Code</span>
            </button>
            <button className="btn" onClick={onRunCode }>
                <span className="material-symbols-outlined">play_arrow</span>
                <span>Run Code</span>  
            </button>
        </div>
        
        
    </div>
}

const styles = {
    fullScreen: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,       
        zIndex: 10,
    }
}