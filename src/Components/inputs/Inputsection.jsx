
import PropTypes from "prop-types";
import NumberField from "../ui/NumberField";




const InputSection = ({inputs, handleInputFields})=>{
return(
<div>
    <p>Inputs</p>
        <NumberField value={inputs.a}
            onChange={handleInputFields} name="a" />
        <NumberField type="number" value={inputs.b} onChange={handleInputFields} name="b" />
    </div>
)
}

InputSection.prototype={
    inputs: PropTypes.shape({
    a: PropTypes.number.isRequired,
    b: PropTypes.number.isRequired,

}).isRequired, handleInputFields:PropTypes.func.isRequired,}

export default InputSection;