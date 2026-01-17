import PropTypes from "prop-types"
import Button from "../ui/Button"
import { useState } from "react"




const HistoryItem = ({historys, disabled, handleRestoreBtn})=>{

    const [show, setshow]= useState(false)
    const handleToggle = () =>{
        setshow(!show)
    }

return(
        <li key={historys.id}>
         <div style={{display:"flex", gap:'1rem', alignItems:'center' }} >
               <p>operation: {historys.inputs.a} {historys.operation} {historys.inputs.b}, Result: {historys.atresult}</p>
               <div>
                <Button text={show ? 'Hide' : 'Show'} onClick={handleToggle} />
               </div>
         </div>

      {show &&     <>
            <small>{historys.date.toLocaleString()}</small>
            <br />
            
            <Button text={'Restore'} 
             onClick={()=>handleRestoreBtn(historys)}
              disabled={disabled}  />
          </> }
           
        </li>
)
}

HistoryItem.prototype = {
    historys: PropTypes.shape({
     id: PropTypes.number.isRequired,
        inputs: PropTypes.shape({
    a: PropTypes.number.isRequired,
    b: PropTypes.number.isRequired,

}).isRequired,
        operation:PropTypes.string.isRequired,
        date: PropTypes.object.isRequired,
        atresult: PropTypes.number.isRequired,
}) , 
disabled: PropTypes.bool.isRequired,
handleRestoreBtn: PropTypes.func.isRequired,
}

HistoryItem.defaultProps ={ disabled: false,}


export default HistoryItem;