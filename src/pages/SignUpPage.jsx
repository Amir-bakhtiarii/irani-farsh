import { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import toast, { Toaster } from "react-hot-toast";
import InputField from "../components/signup/InputField";

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    let newValue = value;

    // محدودیت‌ها برای فیلدها
    if (name === "name") newValue = value.replace(/[^آ-یa-zA-Z\s]/g, "");
    if (name === "phoneNumber") newValue = value.replace(/\D/g, "").slice(0, 11);

    setFormData((prev) => ({ ...prev, [name]: newValue }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }, []);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name || formData.name.length < 3) newErrors.name = "نام باید حداقل ۳ کاراکتر باشد.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "ایمیل معتبر نیست.";
    if (!formData.password || formData.password.length < 8) newErrors.password = "رمز عبور باید حداقل ۸ کاراکتر باشد.";
    if (formData.confirmPassword !== formData.password) newErrors.confirmPassword = "تکرار رمز عبور مطابقت ندارد.";
    if (!/^09\d{9}$/.test(formData.phoneNumber)) newErrors.phoneNumber = "شماره تماس باید ۱۱ رقم و با 09 شروع شود.";
    return newErrors;
  };

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      const validationErrors = validateForm();
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        toast.error("لطفاً خطاهای فرم را برطرف کنید.");
        return;
      }

      setIsSubmitting(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000)); // شبیه‌سازی ثبت‌نام
        toast.success("ثبت‌نام با موفقیت انجام شد");
        setFormData({ name: "", email: "", password: "", confirmPassword: "", phoneNumber: "" });
      } catch (err) {
        toast.error("خطا در ثبت‌نام، دوباره تلاش کنید.");
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData]
  );

  return (
    <section className="flex items-center justify-center min-h-screen px-4 py-10 bg-gray-50">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="relative w-full max-w-sm bg-white rounded-lg shadow-lg p-5">
        {/* دکمه بازگشت */}
        <Link
          to="/"
          className="absolute top-3 left-3 text-[#CB1B1B] hover:text-[#9E1515] transition"
        >
          <FiArrowRight size={22} />
        </Link>

        {/* عنوان */}
        <div className="text-center mb-5 mt-3">
          <h2 className="text-xl font-bold text-[#CB1B1B] mb-1">ایـــرانی فرش</h2>
          <p className="text-base text-[#9E1515]">ثبت نام</p>
        </div>

        {/* فرم */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <InputField
              label="نام"
              type="text"
              name="name"
              id="name"
              placeholder="نام و نام خانوادگی خود را وارد کنید"
              value={formData.name}
              onChange={handleChange}
              required
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <InputField
              label="ایمیل"
              type="email"
              name="email"
              id="email"
              placeholder="ایمیل خود را وارد کنید"
              value={formData.email}
              onChange={handleChange}
              required
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <InputField
              label="رمز عبور"
              type="password"
              name="password"
              id="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>

          <div>
            <InputField
              label="تکرار رمز عبور"
              type="password"
              name="confirmPassword"
              id="confirmPassword"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
            {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
          </div>

          <div>
            <InputField
              label="شماره تماس"
              type="tel"
              name="phoneNumber"
              id="phoneNumber"
              placeholder="09123456789"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
              className="text-right"
            />
            {errors.phoneNumber && <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full text-white bg-[#CB1B1B] hover:bg-[#9E1515] focus:ring-2 focus:outline-none focus:ring-red-200 font-medium rounded-lg text-sm px-4 py-2 cursor-pointer text-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "در حال ثبت‌نام..." : "ثبت نام"}
          </button>

          <p className="font-medium text-center mt-3">
            حساب کاربری دارید؟{" "}
            <Link to="/signin" className="font-semibold">
              <span className="text-[#CB1B1B] cursor-pointer">ورود</span> کنید
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default SignUpPage;
