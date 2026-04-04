import { useParams } from "react-router-dom";
import "./index.scss";
import { EditorContainer } from "./EditorContainer";
import { useCallback, useState } from "react";
import { makeSubmission } from "./service";
 
export const PlaygroundScreen = () => {
    const [showLoader, setShowLoader] = useState(false);
    const params = useParams();
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const { fileId, folderId } = params;

    const importInput = (event) => {
        const file = event.target.files[0];
        const fileType = file.type.includes("text")
        if(fileType) {  
            const fileReader = new FileReader();
            fileReader.readAsText(file); 
            fileReader.onload = function(value){
                setInput(value.target.result); 
            }
        }else{
            alert("Please upload a valid code file");
        }
    } 
    const exportOutput = () => {
        const outputValue = output.trim();
        if(!outputValue) {
            alert("Output is empty. Please run your code to generate some output before exporting.");
            return;
        }
        const outputBlob = new Blob([outputValue], {type: "text/plain"});
        const downloadUrl = URL.createObjectURL(outputBlob);
        const link = document.createElement("a");   
        link.href = downloadUrl;
        link.download = `output.txt`;
        link.click();
    }
    const callback = ({apiStatus, data, message}) => {
        if(apiStatus === 'Loading') {
            setShowLoader(true);
        }else if(apiStatus === 'Error') {
            setShowLoader(false);
            alert("An error occurred while processing your request. Please try again.");
            console.error(message);
        }else{
            setShowLoader(false);
            if(data.status.id === 3) {
                const output = atob(data.stdout);
                setOutput(output);
            }else{
                setOutput(atob(data.stderr))
            }
        }
    }
  
    const runCode = useCallback((code, language) => {
        makeSubmission({code, language, stdin: input, callback})
    },[input]);
    return (
        <div className="playground-container">
            <div className="header-container">
                <img src="/logo.png" alt="Logo" />
            </div>
            <div className="content-container" >
                <div className="editor-container">
                    <EditorContainer fileId={fileId} folderId={folderId} runCode={runCode} />
                </div>
                <div className="input-output-container">
                    <div className="input-header">
                        <b>Input:</b>
                        <label htmlFor="input" className="icon-container">
                            <span className="material-symbols-outlined">
                                upload_file
                            </span>
                            <b>Upload Input</b>
                        </label>
                        <input type="file" id="input" style={{display: 'none'}} onChange={importInput}></input>
                    </div>
                    <textarea value={input} onChange={(e)=> setInput(e.target.value)}></textarea>
                </div>
                <div className="input-output-container">
                    <div className="input-header">
                        <b>Output:</b>
                        <button className="icon-container" onClick={exportOutput}>
                            <span className="material-symbols-outlined">
                                download
                            </span>
                            <b>Export Output</b>
                        </button>
                    </div>
                    <textarea readOnly value={output} onChange={(e)=> setOutput(e.target.value)}></textarea>
                </div>
            </div>
            { showLoader && <div className="fullpage-loader">
                <div className="loader">
                </div>
            </div> }
        </div>
    );
}