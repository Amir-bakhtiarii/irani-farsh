import burgerMenu from "../assets/images/burgermenu.svg";

function LogoAndMenu({ onOpenMenu }) {
  return (
    <div className="flex items-center gap-2">
      <button
        className="max-[600px]:flex hidden cursor-pointer p-2 rounded-lg hover:bg-gray-100 hover:scale-96 transition-all duration-200 active:scale-95"
        onClick={onOpenMenu}
      >
        <img src={burgerMenu} alt="منو" className="h-7 w-7" />
      </button>

      <h1 className="text-[#CB1B1B] text-xl md:text-2xl font-bold">
        ایـــرانی فرش
      </h1>
    </div>
  );
}

export default LogoAndMenu;
