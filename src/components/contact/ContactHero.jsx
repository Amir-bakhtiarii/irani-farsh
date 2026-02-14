import { memo } from "react";

const ContactHero = memo(() => {
  return (
    <div className="text-center mb-12">
      <h1 className="text-4xl font-bold text-[#CB1B1B] mb-4">تماس با ما</h1>
      <p className="text-gray-600 text-lg max-w-2xl mx-auto">
        ما اینجا هستیم تا به سوالات شما پاسخ دهیم
      </p>
    </div>
  );
});

ContactHero.displayName = "ContactHero";

export default ContactHero;
