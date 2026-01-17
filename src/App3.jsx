
import HistorySection from "./Components/history/HistorySection";
import InputSection from "./Components/inputs/Inputsection";
import OperationsSection from "./Components/operation/Operationsection";


/**
 * @Done : Handle user input fields
 * @Done : Handle Operations
 * @Done : Handle a list of histories
 * @DONE : Render history list
 * @DONE : Restore the history
 */
import { useState } from "react";


function* generateId(){
    let id = 0;
    while(true){
        yield id++;
    }
}

const getId = generateId()





const InitialInputState = {
    a: 0,
    b: 0,
}



const App3 =()=>{

   const [inputState, setInputState] = useState({...InitialInputState});
   const [result, setResult]= useState(0);
   const [history, sethistory]= useState([]);
   const [restoredHistory,setRestoredHistory]= useState(null)

   const handleInputFields = (e)=>{
    setInputState({
        ...inputState,
        [e.target.name]: parseInt(e.target.value)
    })
}
const ClearInput = ()=>{
    setInputState({
        ...InitialInputState
    })
    setResult(0)

}

const handleArithmeticOps = (operation)=>{
    if(!inputState.a || !inputState.b){
        alert(`Invalid Input Plass`);
        return;
    }
    const f = new Function('operation',`return ${inputState.a} ${operation} ${inputState.b}`);
    const result = f(operation);
    setResult(result)

    const historys = {
        id: getId.next().value,
        inputs: inputState,
        operation,
        date: new Date(),
        atresult: result

    }
    sethistory([historys, ...history])
    
}
const handleRestoreBtn = (historys)=>{
    setInputState({...historys.inputs})
    setResult(historys.atresult);
    setRestoredHistory(historys.id)
    
}

    return(
        <div style={{width:"50%", margin:"0 auto",  backgroundColor:"#83bbe9ff", padding:'10px 10px', borderRadius:'5px'}}>
            <h1>Result: {result}</h1>
            <InputSection inputs={inputState} handleInputFields={handleInputFields} />
            <OperationsSection handleArithmeticOps={handleArithmeticOps} ClearInput={ClearInput} />
            <HistorySection history={history} restoredHistory={restoredHistory} handleRestoreBtn={handleRestoreBtn} />
       
        </div>
    )
}

export default App3;