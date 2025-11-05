const getBaseUrl = (): string => {

  const buildBase = import.meta.env.VITE_APP_BASE_URL;

  if (buildBase && typeof buildBase === "string" && buildBase.length > 0) {
    return buildBase.replace(/\/+$/, ""); // Remove trailing slashes
  }
  
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }

  return "http://localhost:3000";
};

export default getBaseUrl;
