import {Button} from "../button/Button.tsx";
import {useState} from "react";


export const Counter = () => {
    const [counter, setCounter] = useState(0);
    const incCounterHandler = () => setCounter(counter + 1)
    const resetCounterHandler = () => setCounter(0)

    return (
        <div className="container">
            <div className="box-1">
                <div>
                    {counter}
                </div>
            </div>
            <div className="box-2">
                <Button name={"inc"} onClick={incCounterHandler}/>
                <Button name={"reset"} onClick={resetCounterHandler}/>
            </div>
        </div>
    )
}