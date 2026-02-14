import membershipCarpet from "../../assets/images/membership-carpet.svg";
import membershipButton from "../../assets/images/joinButton.svg";

function MembershipHero() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="flex flex-col-reverse md:flex-row items-center gap-6 md:gap-8">
          <div className="w-full md:w-1/2 text-center">
            <h1 className="text-base sm:text-2xl md:text-3xl lg:text-3xl xl:text-4xl font-extrabold leading-tight md:leading-[1.2] tracking-tight mb-4 text-gray-900">
              عضویت در باشگاه مشتریان <br />
              <span className="text-[#CB1B1B]">ایـــرانی فرش</span>
            </h1>

            <p className="text-base sm:text-xl md:text-xl font-medium leading-relaxed text-gray-700 mb-6">
              با عضویت در باشگاه مشتریان ایرانــی فرش زودتر از تخفیفات با خبر
              شوید و از امکان تحویل رایگان فرش های خود بهره مند شوید.
            </p>

            <div className="flex justify-center">
              <button className="cursor-pointer transform transition duration-300 ease-in-out hover:-translate-y-0.5">
                <img
                  src={membershipButton}
                  alt="ایجاد عضویت"
                  aria-label="عضویت"
                  className="h-10 md:h-12"
                />
              </button>
            </div>
          </div>

          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <img
              className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg h-[400px] md:h-[670px] object-cover object-center rounded-lg"
              alt="membership hero"
              src={membershipCarpet}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default MembershipHero;
