import "./SettingsModal.css";
import {useState} from "react";

const SettingsModal = ({backgroundColor, color, setBackgroundColor, setColor, onClose}) =>{

    const [thisBackgroundColor, setThisBackgroundColor] = useState(backgroundColor);
    const [thisColor, setThisColor] = useState(color);

    const handleOnClickSaveChanges = () =>{
        setBackgroundColor(thisBackgroundColor);
        setColor(thisColor);
        onClose();
    }

    const handleOnChangeSetBackgroundColor = (e) => {
        setThisBackgroundColor(e.target.value);
    }

    const handleOnChangeSetColor = (e) => {
        setThisColor(e.target.value);
    }



    return(
        <div className = "settings-modal-window">
            <div className="settings-modal-content" style={{backgroundColor: backgroundColor, color: color}}>
                <div className="settings-header d-flex flex-row gap-5">
                    <h4>Settings</h4>
                    <i className="xmark-icon fa-solid fa-xmark" onClick={onClose}></i>
                </div>

                <div className="settings-body d-flex flex-column gap-3 mt-4 ms-3">
                    <label>Background color:</label>
                    <input type="color" value={thisBackgroundColor} onChange={handleOnChangeSetBackgroundColor} />

                    <label>Text color:</label>
                    <input type="color" value={thisColor} onChange={handleOnChangeSetColor} />
                </div>

                <div className = "settings-footer">
                    <button onClick={handleOnClickSaveChanges} className="w-100 btn border border-gray mt-5">Save</button>
                </div>
            </div>
        </div>
    );
}

export default SettingsModal;