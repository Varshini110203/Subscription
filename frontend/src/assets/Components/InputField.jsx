const TextBox = ({name, value, onChange, type="text", ...props}) => {
    return (
        <input
            name={name}
            value={value}
            onChange={onChange}
            type={type}
            {...props}
        />
    )
}

export default TextBox; 