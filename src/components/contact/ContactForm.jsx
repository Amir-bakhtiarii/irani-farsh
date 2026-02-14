import { memo, useState, useCallback } from "react";
import toast, { Toaster } from "react-hot-toast";

const ContactForm = memo(() => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // هندل تغییر فیلدها
  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    const patterns = {
      fullName: /[^آ-یa-zA-Z\s]/g,
      phone: /\D/g,
      subject: /[^آ-یa-zA-Z0-9\s]/g,
    };
    let newValue = value.replace(patterns[name] || "", "");
    if (name === "phone") newValue = newValue.slice(0, 11);

    setFormData((prev) => ({ ...prev, [name]: newValue }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }, []);

  // اعتبارسنجی
  const validateForm = () => {
    const { fullName, phone, email, subject, message } = formData;
    const newErrors = {};
    if (fullName.length < 3)
      newErrors.fullName = "نام و نام خانوادگی باید حداقل ۳ کاراکتر باشد.";
    if (!/^09\d{9}$/.test(phone))
      newErrors.phone = "شماره تماس باید ۱۱ رقم و با 09 شروع شود.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "ایمیل معتبر نیست.";
    if (subject.length < 3)
      newErrors.subject = "موضوع باید حداقل ۳ کاراکتر باشد.";
    if (message.length < 5)
      newErrors.message = "پیام باید حداقل ۵ کاراکتر باشد.";
    return newErrors;
  };

  // ارسال فرم
  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      toast.dismiss();
      const validationErrors = validateForm();

      if (Object.keys(validationErrors).length) {
        setErrors(validationErrors);
        toast.error("لطفاً مقادیر معتبر وارد کنید.", {
          id: "form-toast",
          position: "top-center",
        });
        return;
      }

      setIsSubmitting(true);
      try {
        await new Promise((r) => setTimeout(r, 1000));
        toast.success("پیام شما با موفقیت ارسال شد", {
          id: "form-toast",
          position: "top-center",
        });
        setFormData({
          fullName: "",
          phone: "",
          email: "",
          subject: "",
          message: "",
        });
      } catch {
        toast.error("خطا در ارسال پیام. لطفاً دوباره تلاش کنید.", {
          id: "form-toast",
          position: "top-center",
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData]
  );

  const inputClass = (err) =>
    `w-full px-4 py-3 border rounded-lg transition-colors focus:ring-2 focus:ring-[#CB1B1B] ${
      err ? "border-red-500" : "border-gray-300"
    }`;

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <Toaster position="top-center" />
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        پیام خود را ارسال کنید
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="نام و نام خانوادگی"
            name="fullName"
            placeholder="نام خود را وارد کنید"
            {...{ formData, handleInputChange, errors, inputClass }}
          />
          <Field
            label="شماره تماس"
            name="phone"
            placeholder="09123456789"
            {...{ formData, handleInputChange, errors, inputClass }}
          />
        </div>
        <Field
          label="ایمیل"
          name="email"
          placeholder="ایمیل خود را وارد کنید"
          type="email"
          {...{ formData, handleInputChange, errors, inputClass }}
        />
        <Field
          label="موضوع"
          name="subject"
          placeholder="موضوع پیام خود را وارد کنید"
          {...{ formData, handleInputChange, errors, inputClass }}
        />
        <Field
          label="پیام"
          name="message"
          placeholder="پیام خود را بنویسید"
          textarea
          {...{ formData, handleInputChange, errors, inputClass }}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#CB1B1B] text-white py-3 rounded-lg hover:bg-red-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "در حال ارسال..." : "ارسال پیام"}
        </button>
      </form>
    </div>
  );
});

// کامپوننت ورودی (برای input و textarea یکی شده)
const Field = ({
  label,
  name,
  type = "text",
  placeholder,
  textarea,
  formData,
  handleInputChange,
  errors,
  inputClass,
}) => (
  <div>
    <label htmlFor={name} className="block text-gray-700 font-medium mb-2">
      {label}
    </label>
    {textarea ? (
      <textarea
        id={name}
        name={name}
        rows="5"
        value={formData[name]}
        onChange={handleInputChange}
        placeholder={placeholder}
        className={`${inputClass(errors[name])} resize-none`}
      />
    ) : (
      <input
        id={name}
        name={name}
        type={type}
        value={formData[name]}
        onChange={handleInputChange}
        placeholder={placeholder}
        className={inputClass(errors[name])}
      />
    )}
    {errors[name] && (
      <p className="text-red-500 text-sm mt-1">{errors[name]}</p>
    )}
  </div>
);

ContactForm.displayName = "ContactForm";
export default ContactForm;
