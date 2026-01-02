const axios = require("axios");

const LeadLabsService = axios.create({
  baseURL: "https://www.linkedin.com/sales-api",

  validateStatus: function (/* status */) {
    return true; // Resolve for all status codes
  },
});

module.exports = LeadLabsService;
