import { memo } from "react";
import contactItems from "../../constants/contactItems";

const ContactInfo = memo(() => {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">اطلاعات تماس</h2>

        <div className="space-y-6">
          {contactItems.map((item, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="bg-[#CB1B1B] text-white p-3 rounded-full flex-shrink-0">
                <span className="text-lg"><item.icon /></span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">
                  {item.title}
                </h3>
                {item.details.map((detail, detailIndex) => (
                  <p key={detailIndex} className="text-gray-600">
                    {detail}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

ContactInfo.displayName = "ContactInfo";

export default ContactInfo;
