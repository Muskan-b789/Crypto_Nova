import { FiAlertTriangle } from "react-icons/fi";


const ErrorMessage = ({ message = "Something went wrong. Please try again." }) => {
  return (
    <div className="glass-card flex flex-col items-center text-center gap-3 p-8 my-6">
      <FiAlertTriangle className="text-red text-4xl" />
      <p className="text-white/80">{message}</p>
    </div>
  );
};

export default ErrorMessage;
