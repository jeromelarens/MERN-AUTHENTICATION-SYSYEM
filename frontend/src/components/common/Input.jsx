const Input = ({
  type,
  placeholder,
  value,
  onChange,
  name,
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      name={name}
      style={{
        display: "block",
        marginBottom: "10px",
        padding: "10px",
        width: "300px",
      }}
    />
  );
};

export default Input;