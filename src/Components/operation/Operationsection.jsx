import shortid from "shortid";
import Button from "../ui/Button"
import PropTypes from "prop-types";


const OperationsSection = ({handleArithmeticOps, ClearInput})=>{

    const operation = [
        {
            id:shortid.generate(),
            text: '+',
            onClick:() =>handleArithmeticOps ('+')
        },
        {
            id:shortid.generate(),
            text: '-',
            onClick:() =>handleArithmeticOps ('-')
        },
        {
            id:shortid.generate(),
            text: '*',
            onClick:() =>handleArithmeticOps ('*')
        },
        {
            id:shortid.generate(),
            text: '/',
            onClick:() =>handleArithmeticOps ('/')
        },
        {
            id:shortid.generate(),
            text: '%',
            onClick:() =>handleArithmeticOps ('%')
        },
        {
            id:shortid.generate(),
            text: '**',
            onClick:() =>handleArithmeticOps ('**')
        },
        {
            id:shortid.generate(),
            text: 'clear',
            onClick: ClearInput
        },
    ]
    return(
                <div>
            <p>Operations</p>
            <div>
                {operation.map(ops => <Button key={ops.id} text={ops.text} onClick={ops.onClick} />)}
            </div>
        </div>
    )
}

OperationsSection.prototype = {
    handleArithmeticOps: PropTypes.func.isRequired, 
        ClearInput:PropTypes.func.isRequired, 
}


export default OperationsSection;