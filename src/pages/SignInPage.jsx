import { Link, useNavigate } from "react-router-dom";
import InputField from "../components/signup/InputField";
import { FiArrowRight } from "react-icons/fi"; 
import { useState } from "react";

const SignInPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    phoneNumber: "",
    password: "",
  });
  const [loading, setLoading] = useState(false); // وضعیت لودینگ

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "phoneNumber") {
      newValue = newValue.replace(/\D/g, "");
      if (newValue.length > 11) newValue = newValue.slice(0, 11);
    }

    setFormData((prev) => ({ ...prev, [name]: newValue }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.phoneNumber && formData.password.length >= 8) {
      setLoading(true);

      // شبیه‌سازی درخواست به سرور
      setTimeout(() => {
        localStorage.setItem("user", JSON.stringify(formData));
        setLoading(false);
        navigate("/");
      }, 2000); // ۲ ثانیه لودینگ
    } else {
      alert("اطلاعات وارد شده صحیح نیست!");
    }
  };

  return (
    <section className="flex items-center justify-center min-h-screen px-4 py-10 bg-gray-50">
      <div className="relative w-full max-w-sm bg-white rounded-lg shadow-lg p-5">
        {/* دکمه برگشت */}
        <Link
          to="/"
          className="absolute top-3 left-3 text-[#CB1B1B] hover:text-[#9E1515] transition"
        >
          <FiArrowRight size={22} />
        </Link>

        <div className="text-center mb-5 mt-3">
          <h2 className="text-xl font-bold text-[#CB1B1B] mb-1">ایـــرانی فرش</h2>
          <p className="text-base text-[#9E1515]">ورود</p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <InputField
            label="شماره تماس"
            type="tel"
            name="phoneNumber"
            id="phone-number"
            placeholder="09123456789"
            required
            inputMode="numeric"
            maxLength={11}
            value={formData.phoneNumber}
            onChange={handleChange}
            
          />

          <InputField
            label="رمز عبور"
            type="password"
            name="password"
            id="password"
            placeholder="••••••••"
            required
            minLength={8}
            value={formData.password}
            onChange={handleChange}
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full text-white ${
              loading ? "bg-gray-400" : "bg-[#CB1B1B] hover:bg-[#9E1515]"
            } focus:ring-2 focus:outline-none focus:ring-red-200 font-medium 
            rounded-lg text-sm px-4 py-2 cursor-pointer text-center flex items-center justify-center`}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              "ورود"
            )}
          </button>

          <p className="font-medium text-center mt-3">
            ثبت نام نکرده‌اید؟{" "}
            <Link to="/signup" className="font-semibold">
              همین حالا{" "}
              <span className="text-[#CB1B1B] cursor-pointer">عضو</span> شوید
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default SignInPage;
