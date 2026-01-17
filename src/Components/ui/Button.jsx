import PropTypes from "prop-types";

const Button = ({text, onClick, disabled, customStyle})=>{

    const disableStyle = {
        backgroundColor:'#999',
        color:'#333',
        cursor:'default'

    }

   const style = {
    marginRight:'0.25rem',
    padding: '0.25rem 1rem',
    backgroundColor: '#ddd',
    color:'#212121',
    cursor:'pointer',
    borderRadius:'0.1rem',
    border:'none',
    ...customStyle,
   
    ...(disabled && disableStyle)
   };


 return(
    <button style={style} onClick={onClick} disabled={disabled}  >{text}</button>
 )
}


Button.propTypes ={
    text: PropTypes.string.isRequired,
    onClick: PropTypes.func.isRequired,
    disabled: PropTypes.bool,
    customStyle:PropTypes.object
}
Button.defaultProps={
    customStyle: {},
    disbled: false
}

export default Button;