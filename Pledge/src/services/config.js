// API Configuration
// Change this URL when moving from localhost to production

export const API_CONFIG = {
  // Base URL - change this for production deployment
  BASE_URL: "http://localhost:5158",

  // API Endpoints
  ENDPOINTS: {
    EMPLOYEE_PLEDGE: {
      DETAILS: "/api/EmployeePledge/details",
      SUBMIT: "/api/EmployeePledge/submit",
    },
  },

  // Request configuration
  TIMEOUT: 10000, // 10 seconds

  // Headers
  HEADERS: {
    CONTENT_TYPE: "application/json",
    ACCEPT: "application/json",
  },
};

// Environment-specific configurations
export const getAPIConfig = (environment = "development") => {
  const configs = {
    development: {
      ...API_CONFIG,
      BASE_URL: "http://localhost:5158",
    },
    staging: {
      ...API_CONFIG,
      BASE_URL: "https://staging-api.yourcompany.com",
    },
    production: {
      ...API_CONFIG,
      BASE_URL: "https://api.yourcompany.com",
    },
  };

  return configs[environment] || configs.development;
};

export default API_CONFIG;
