import { useEffect, useState } from "react";

const NetworkStatus = () => {
  const [online, setOnline] = useState(navigator.onLine);
  const [showMessage, setShowMessage] = useState(false);
  const [messageType, setMessageType] = useState("offline"); // offline | online

  useEffect(() => {
    const handleOnline = () => {
      setOnline(true);
      setMessageType("online");
      setShowMessage(true);

      // بعد از 3 ثانیه بنر آنلاین محو شود
      setTimeout(() => setShowMessage(false), 3000);
    };

    const handleOffline = () => {
      setOnline(false);
      setMessageType("offline");
      setShowMessage(true);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!showMessage) return null;

  return (
    <div
      className={`fixed top-0 left-0 w-full text-center py-2 z-[9999] transition-transform duration-300 ${
        messageType === "offline"
          ? "bg-red-600 text-white translate-y-0"
          : "bg-green-600 text-white translate-y-0"
      }`}
    >
      {messageType === "offline"
        ? "اینترنت قطع است. لطفا اتصال خود را بررسی کنید."
        : "اینترنت وصل شد!"}
    </div>
  );
};

export default NetworkStatus;
