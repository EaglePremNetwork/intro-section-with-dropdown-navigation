import heroMobile from "./assets/image-hero-mobile.png";
import heroDesktop from "./assets/image-hero-desktop.png";
import audiophile from "./assets/client-audiophile.svg";
import databiz from "./assets/client-databiz.svg";
import maker from "./assets/client-maker.svg";
import meet from "./assets/client-meet.svg";
import iconMenu from "./assets/icon-menu.svg";
import iconClose from "./assets/icon-close-menu.svg";
import snapLogo from "./assets/logo.svg";
import arrowDown from "./assets/icon-arrow-down.svg";
import { useState, useEffect, useRef } from "react";
import { companies, features } from "./data";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);
  const [isCompaniesOpen, setIsCompaniesOpen] = useState(false);

  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const hasOpenedRef = useRef(false);

  function toggleFeatures() {
    setIsFeaturesOpen((prev) => !prev);
  }
  function toggleCompany() {
    setIsCompaniesOpen((prev) => !prev);
  }

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return (): void => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      hasOpenedRef.current = true;
      closeButtonRef.current?.focus();
    } else if (hasOpenedRef.current) {
      openButtonRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function featuresItems(className: string) {
    return features.map((feature) => {
      return (
        <div key={feature.label} className={className}>
          <img src={feature.icon} alt="" aria-hidden="true" />
          <a href="#">{feature.label}</a>
        </div>
      );
    });
  }

  function companiesItems(className: string) {
    return companies.map((company) => {
      return (
        <div key={company.label} className={className}>
          <a href="#">{company.label}</a>
        </div>
      );
    });
  }

  return (
    <main className="min-h-dvh flex flex-col bg-gray-50">
      <header className="flex items-center px-6 py-5">
        <div className="flex flex-1 justify-between lg:justify-start gap-4">
          <img className="pt-2" src={snapLogo} alt="Snap logo" />
          <button
            className="block lg:hidden"
            ref={openButtonRef}
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <img src={iconMenu} alt="Open menu" />
          </button>

          <nav className="hidden lg:flex lg:gap-5 lg:text-sm lg:items-center lg:text-gray-500">
            <div
              className="relative"
              onMouseEnter={() => setIsFeaturesOpen(true)}
              onMouseLeave={() => setIsFeaturesOpen(false)}
            >
              <button
                className="flex items-center cursor-pointer hover:text-gray-950"
                aria-expanded={isFeaturesOpen}
                aria-controls="desktop-features-menu"
              >
                Features
                <img
                  className="h-2 ml-4 lg:ml-1.5"
                  src={arrowDown}
                  alt=""
                  aria-hidden="true"
                />
              </button>
              {isFeaturesOpen && (
                <div
                  id="desktop-features-menu"
                  className="absolute top-full right-0 flex flex-col gap-2 w-40 mt-2 p-6 rounded-xl shadow-[4px_4px_32px_4px_rgba(0,0,0,0.1)] bg-white"
                >
                  {featuresItems("flex gap-4")}
                </div>
              )}
            </div>
            <div
              className="relative"
              onMouseEnter={() => setIsCompaniesOpen(true)}
              onMouseLeave={() => setIsCompaniesOpen(false)}
            >
              <button
                className="lg:flex items-center hover:text-gray-950"
                aria-expanded={isCompaniesOpen}
                aria-controls="desktop-companies-menu"
              >
                Company
                <img
                  className="h-2 ml-4 lg:ml-1.5"
                  src={arrowDown}
                  alt=""
                  aria-hidden="true"
                />
              </button>
              {isCompaniesOpen && (
                <div
                  id="desktop-companies-menu"
                  className="absolute top-full left-0 flex flex-col gap-2 w-40 mt-2 p-6 rounded-xl shadow-[4px_4px_32px_4px_rgba(0,0,0,0.1)] bg-white"
                >
                  {companiesItems("flex gap-4")}
                </div>
              )}
            </div>
            <a className="hover:text-gray-950" href="#">
              Careers
            </a>
            <a className="hover:text-gray-950" href="#">
              About
            </a>
          </nav>
        </div>
        <div className="hidden lg:flex lg:text-sm lg:text-gray-500 lg:gap-4 lg:items-center">
          <a className="hover:text-gray-950" href="#">
            Login
          </a>
          <a
            className="rounded-lg border px-4 py-2 hover:border-gray-950 hover:text-gray-950"
            href="#"
          >
            Register
          </a>
        </div>
      </header>

      {isOpen && (
        <div className="fixed inset-0 flex">
          <div
            onClick={() => setIsOpen(false)}
            className="flex-1 bg-black/50"
          ></div>
          <nav
            id="mobile-menu"
            className="flex flex-col w-2/3 max-w-xs gap-4 bg-white p-6 text-gray-500"
          >
            <button
              className="self-end lg:hidden"
              ref={closeButtonRef}
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
            >
              <img src={iconClose} alt="Close menu" />
            </button>
            <button
              onClick={toggleFeatures}
              aria-expanded={isFeaturesOpen}
              aria-controls="mobile-features-menu"
              className="flex items-center"
            >
              Features
              <img
                className="h-2 pl-4"
                src={arrowDown}
                alt=""
                aria-hidden="true"
              />
            </button>
            {isFeaturesOpen && (
              <div id="mobile-features-menu" className="flex flex-col gap-2">
                {featuresItems("flex gap-4 text-gray-600 mt-2 ml-6")}
              </div>
            )}
            <button
              onClick={toggleCompany}
              className="flex items-center"
              aria-expanded={isCompaniesOpen}
              aria-controls="mobile-companies-menu"
            >
              Company
              <img
                className="h-2 pl-4"
                src={arrowDown}
                alt=""
                aria-hidden="true"
              />
            </button>
            {isCompaniesOpen && (
              <div id="mobile-companies-menu" className="flex flex-col gap-2">
                {companiesItems("flex gap-4 text-gray-600 mt-2 ml-6")}
              </div>
            )}
            <a href="#">Careers</a>
            <a href="#">About</a>
            <div className="flex flex-col items-center mt-6 gap-4">
              <a href="#">Login</a>
              <a className="flex px-16 py-1.5 rounded-xl border-2" href="#">
                Register
              </a>
            </div>
          </nav>
        </div>
      )}
      <div className="flex flex-col lg:flex-row lg:m-20 lg:gap-6">
        <div className="flex justify-center lg:w-1/3 lg:order-2">
          <picture>
            <source media="(min-width: 1024px)" srcSet={heroDesktop} />
            <img src={heroMobile} alt="Hero Image of Snap" />
          </picture>
        </div>

        <section className="flex flex-col items-center justify-center gap-6 p-5 lg:w-2/3 lg:order-1 lg:items-start">
          <h1 className="font-bold text-[28px] min-[375px]:text-[34px] lg:text-6xl lg:leading-none">
            Make remote work
          </h1>
          <p className="text-center text-[16px] text-gray-950 lg:text-left lg:mr-22 py-4">
            Get your team in sync, no matter your location. Streamline
            processes, create team rituals, and watch productivity soar.
          </p>
          <button className="flex items-center font-bold px-5 py-3 rounded-xl border text-gray-50 bg-gray-950 lg:hover:bg-gray-50 lg:hover:text-gray-950 lg:hover:border">
            Learn more
          </button>
          <div className="flex justify-between items-center gap-4 mt-6 lg:mt-12">
            <img className="h-4 lg:h-6" src={databiz} alt="databiz logo" />
            <img
              className="h-6 lg:h-8"
              src={audiophile}
              alt="audiophile logo"
            />
            <img className="h-4 lg:h-6" src={meet} alt="meet logo" />
            <img className="h-5 lg:h-8" src={maker} alt="maker logo" />
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
