const Button = ({text, onClick="",type="",name, ...props}) => {
    return (
        <button
            onClick={onClick}
            name={name}
            type={type}
            {...props}
        >
            {text}
        </button>
    )
}

export default Button; 