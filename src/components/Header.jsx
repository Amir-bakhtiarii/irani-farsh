import { useState } from "react";
import LogoAndMenu from "./LogoAndMenu";
import SearchBar from "./SearchBar";
import ActionButtons from "./ActionButtons";
import NavMenu from "./NavMenu";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky mt-2 top-0 z-50">
      <div className="flex items-center justify-between px-4 md:px-6 py-3">
        <LogoAndMenu onOpenMenu={() => setIsMenuOpen(true)} />
        <SearchBar variant="desktop" />
        <ActionButtons />
      </div>

      <div className="px-4 mb-3 block sm:hidden">
        <SearchBar variant="mobile" />
      </div>

      <NavMenu isMenuOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </header>
  );
}

export default Header;
