const Button = ({
  children,
  type = "button",
}) => {
  return (
    <button
      type={type}
      style={{
        padding: "10px 20px",
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
};

export default Button;