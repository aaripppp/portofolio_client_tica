export type NavigationItem = {
  id: string;
  label: string;
};

export const navigationItems: NavigationItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "portfolio", label: "Portfolio" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

// Replace this path when Tika's real CV asset is available.
export const CV_ASSET_PATH = "/cv/tica-cv.pdf";
