import PropTypes from "prop-types"
import HistoryItem from "./HistoryItem"




const HistorySection = ({history, restoredHistory, handleRestoreBtn})=>{

    return(
             <div>
                <p>History</p>
                {history.length === 0 ? ( <p>
                    <small>There is on history</small>
                </p>):(<ul>
                  {history.map((historys)=> (<HistoryItem key={historys.id} disabled={restoredHistory == historys.id} historys={historys}
                  handleRestoreBtn={handleRestoreBtn} />))}
                </ul>)}
               
                
            </div>
    )
}

HistorySection.prototype ={
    history: PropTypes.arrayOf({
     id: PropTypes.number.isRequired,
        inputs: PropTypes.shape({
    a: PropTypes.number.isRequired,
    b: PropTypes.number.isRequired,

}).isRequired,
        operation:PropTypes.string.isRequired,
        date: PropTypes.object.isRequired,
        atresult: PropTypes.number.isRequired,
}),
     restoredHistory: PropTypes.number.isRequired,
     handleRestoreBtn: PropTypes.func.isRequired
}


export default HistorySection