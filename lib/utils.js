const headers = (cookie, token) => {
  const headers = {};
  headers["accept"] = "*/*";
  headers["accept-language"] = "en-GB,en-US;q=0.9,en;q=0.8";
  headers["cookie"] = cookie;
  headers["csrf-token"] = parseCookieString(cookie)["JSESSIONID"].split('"')[1];
  headers["priority"] = "u=1, i";
  headers["referer"] =
    "https://www.linkedin.com/sales/search/people?query=(recentSearchParam%3A(id%3A3692214268%2CdoLogHistory%3Atrue)%2Cfilters%3AList((type%3AFOLLOWS_YOUR_COMPANY%2Cvalues%3AList((id%3ACF%2Ctext%3AFollowing%2520your%2520company%2CselectionType%3AINCLUDED)))%2C(type%3ACOMPANY_HEADCOUNT%2Cvalues%3AList((id%3AB%2Ctext%3A1-10%2CselectionType%3AINCLUDED)%2C(id%3AC%2Ctext%3A11-50%2CselectionType%3AINCLUDED)%2C(id%3AD%2Ctext%3A51-200%2CselectionType%3AINCLUDED)%2C(id%3AE%2Ctext%3A201-500%2CselectionType%3AINCLUDED)%2C(id%3AF%2Ctext%3A501-1000%2CselectionType%3AINCLUDED)%2C(id%3AG%2Ctext%3A1001-5000%2CselectionType%3AINCLUDED)%2C(id%3AH%2Ctext%3A5001-10%252C000%2CselectionType%3AINCLUDED)%2C(id%3AI%2Ctext%3A10%252C000%252B%2CselectionType%3AINCLUDED)))%2C(type%3AREGION%2Cvalues%3AList((id%3A102393603%2Ctext%3AAsia%2CselectionType%3AINCLUDED)%2C(id%3A91000010%2Ctext%3AOceania%2CselectionType%3AINCLUDED)%2C(id%3A91000007%2Ctext%3AEMEA%2CselectionType%3AEXCLUDED)%2C(id%3A91000006%2Ctext%3ADACH%2CselectionType%3AEXCLUDED)%2C(id%3A102221843%2Ctext%3ANorth%2520America%2CselectionType%3AINCLUDED)%2C(id%3A91000005%2Ctext%3ABenelux%2CselectionType%3AEXCLUDED)))%2C(type%3APAST_COMPANY%2Cvalues%3AList((id%3Aurn%253Ali%253Aorganization%253A38373%2Ctext%3AZoho%2CselectionType%3AINCLUDED%2Cparent%3A(id%3A0))))))&sessionId=iTFtUNpUTDCoSUEuQ9lYiA%3D%3D&viewAllFilters=true";
  headers["sec-ch-ua"] =
    '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"';
  headers["sec-ch-ua-mobile"] = "?0";
  headers["sec-ch-ua-platform"] = '"macOS"';
  headers["sec-fetch-dest"] = "empty";
  headers["sec-fetch-mode"] = "cors";
  headers["sec-fetch-site"] = "same-origin";
  headers["user-agent"] =
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";
  headers["x-li-lang"] = "en_US";
  headers["x-li-page-instance"] =
    "urn:li:page:d_sales2_search_people;O7oum0hJQ3SY+Kd0h9KCOw==";
  headers["x-li-track"] =
    '{"clientVersion":"2.0.349","mpVersion":"2.0.349","osName":"web","timezoneOffset":5.5,"timezone":"Asia/Calcutta","deviceFormFactor":"DESKTOP","mpName":"lighthouse-web","displayDensity":2,"displayWidth":3024,"displayHeight":1964}';
  headers["x-restli-protocol-version"] = "2.0.0";
  if (!!token) {
    headers["x-li-identity"] = token;
  }
  return { headers };
};

const parseCookieString = (cookieString) => {
  return cookieString.split(";").reduce((cookies, cookie) => {
    const [name, value] = cookie.split("=").map((c) => c.trim());
    cookies[name] = value;
    return cookies;
  }, {});
};

const parseQueryParams = (queryString) => {
  var queryParams = {};

  if (queryString) {
    var pairs = queryString.split("&"); // Split parameters
    for (var i = 0; i < pairs.length; i++) {
      var pair = pairs[i].split("="); // Split key-value pair
      var key = pair[0]; // Decode key
      console.log(key, "key");
      var value = pair[1] ? pair[1] : ""; // Decode value (if exists)
      queryParams[key] = value; // Add to object
    }
  }
  return queryParams;
};

const decodeSearchParam = (param) => {};
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = {
  headers,
  parseCookieString,
  parseQueryParams,
  delay,
};
