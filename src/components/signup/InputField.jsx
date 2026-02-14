import { useState } from "react";
import { FiEye, FiEyeOff, FiUser, FiMail, FiLock, FiPhone } from "react-icons/fi";

const InputField = ({ label, type, name, id, placeholder, required, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);

  const renderRightIcon = () => {
    const iconClass =
      "absolute right-3 mt-3 top-1/2 -translate-y-1/2 text-[#CB1B1B]";
    switch (type) {
      case "text":
        return <FiUser className={iconClass} />;
      case "email":
        return <FiMail className={iconClass} />;
      case "password":
        return <FiLock className={iconClass} />;
      case "tel":
        return <FiPhone className={iconClass} />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full relative">
      <label
        htmlFor={id}
        className="block mb-2 text-sm font-medium text-[#CB1B1B]"
      >
        {label}
      </label>
      {renderRightIcon()}
      <input
        type={type === "password" ? (showPassword ? "text" : "password") : type}
        name={name}
        id={id}
        placeholder={placeholder}
        required={required}
        {...props} 
        className={`w-full border border-[#CB1B1B] text-md rounded-lg 
        focus:border-gray-600 block p-3 ${
          type === "password" ? "pr-10 pl-10" : "pr-10 pl-3"
        } placeholder-gray-400`}
      />
      {type === "password" && (
        <span
          className="absolute left-3 top-1/2 pt-6 -translate-y-1/2 cursor-pointer text-[#CB1B1B]"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <FiEyeOff /> : <FiEye />}
        </span>
      )}
    </div>
  );
};

export default InputField;
