import "./Settings.css"
import {Button} from "../button/Button.tsx";

export const Settings = () => {
    return (
        <div className="container">
            <div className="box-1">
                <div>
                    <span className={"value"}>max value:</span>
                    <input/>
                </div>
                <div>
                    <span className={"value"}>min value:</span>
                    <input/>
                </div>
            </div>
            <div className="box-2">
                <Button name={"set"}/>
            </div>
        </div>
    )
}