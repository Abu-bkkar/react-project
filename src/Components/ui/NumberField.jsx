

import PropTypes from "prop-types";

const NumberField = ( {value, onChange,name} )=>{

    const style ={
        padding: '0.25rem',
        borderRadius:'0.1rem',
        border:'1px solid gray',
        outline:'none',
        backround:'#fff'
    }
    return(
        <input style={style} type="number" value=  {value} onChange={onChange}  name={name}/>
    )

}

NumberField.PropTypes = {
    value: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
};

export default NumberField;