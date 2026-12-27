import {faCompass,faShip,faScrewdriverWrench,faTag,faLightbulb,faBullhorn,faAnchor,faKey} from "@fortawesome/free-solid-svg-icons";
import { NAVIGATION_STRUCTURE } from "../models/NavigationStructureModel.types";
import { NavigationDropdown } from "./NavigationDropdown";

export function NavbarPrimaryMenu() {
  const navigationIcons = [
    faCompass,
    faShip,
    faScrewdriverWrench,
    faTag,
    faLightbulb,
    faBullhorn,
    faAnchor,
    faKey
  ];

  return (
    <div className="relative z-40 w-full border-b border-[#385170]/10 bg-[#e7eaf6]/95 shadow-[0_4px_16px_rgba(34,40,49,0.06)] backdrop-blur-md">
      <div className="mx-auto flex min-h-[54px] max-w-[1556px] items-center px-5 sm:px-8 lg:px-12">
        {/* Navigation */}
        <div className="flex min-w-0 flex-1 items-center justify-center">
          <div className="-mx-1 flex flex-1 items-center justify-between 2xl:-mx-3">
            {NAVIGATION_STRUCTURE.map((nav, index) => (
              <NavigationDropdown
                key={nav.label}
                label={nav.label}
                items={nav.items}
                icon={navigationIcons[index]}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
