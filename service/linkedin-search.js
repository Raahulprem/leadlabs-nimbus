const { headers } = require("../lib/utils");
const LeadLabsService = require("./main");

const salesApiLeadSearch = (cookie, token, query, start, end, sessionId) =>
  LeadLabsService.get(
    `/salesApiLeadSearch?q=searchQuery&query=${query}&start=${start}&count=${end}&trackingParam=(sessionId:${sessionId})&decorationId=com.linkedin.sales.deco.desktop.searchv2.LeadSearchResult-14`,
    { ...headers(cookie, token) }
  );

module.exports = {
  salesApiLeadSearch,
};

// (recentSearchParam%3A(id%3A3692214268%2CdoLogHistory%3Atrue)%2Cfilters%3AList((type%3AFOLLOWS_YOUR_COMPANY%2Cvalues%3AList((id%3ACF%2Ctext%3AFollowing%2520your%2520company%2CselectionType%3AINCLUDED)))%2C(type%3ACOMPANY_HEADCOUNT%2Cvalues%3AList((id%3AB%2Ctext%3A1-10%2CselectionType%3AINCLUDED)%2C(id%3AC%2Ctext%3A11-50%2CselectionType%3AINCLUDED)%2C(id%3AD%2Ctext%3A51-200%2CselectionType%3AINCLUDED)%2C(id%3AE%2Ctext%3A201-500%2CselectionType%3AINCLUDED)%2C(id%3AF%2Ctext%3A501-1000%2CselectionType%3AINCLUDED)%2C(id%3AG%2Ctext%3A1001-5000%2CselectionType%3AINCLUDED)%2C(id%3AH%2Ctext%3A5001-10%252C000%2CselectionType%3AINCLUDED)%2C(id%3AI%2Ctext%3A10%252C000%252B%2CselectionType%3AINCLUDED)))%2C(type%3AREGION%2Cvalues%3AList((id%3A102393603%2Ctext%3AAsia%2CselectionType%3AINCLUDED)%2C(id%3A91000010%2Ctext%3AOceania%2CselectionType%3AINCLUDED)%2C(id%3A91000007%2Ctext%3AEMEA%2CselectionType%3AEXCLUDED)%2C(id%3A91000006%2Ctext%3ADACH%2CselectionType%3AEXCLUDED)%2C(id%3A102221843%2Ctext%3ANorth%2520America%2CselectionType%3AINCLUDED)%2C(id%3A91000005%2Ctext%3ABenelux%2CselectionType%3AEXCLUDED)))%2C(type%3APAST_COMPANY%2Cvalues%3AList((id%3Aurn%253Ali%253Aorganization%253A38373%2Ctext%3AZoho%2CselectionType%3AINCLUDED%2Cparent%3A(id%3A0))))))

// (recentSearchParam:(id:3692214268,doLogHistory:true),filters:List((type:FOLLOWS_YOUR_COMPANY,values:List((id:CF,text:Following%20your%20company,selectionType:INCLUDED))),(type:COMPANY_HEADCOUNT,values:List((id:B,text:1-10,selectionType:INCLUDED),(id:C,text:11-50,selectionType:INCLUDED),(id:D,text:51-200,selectionType:INCLUDED),(id:E,text:201-500,selectionType:INCLUDED),(id:F,text:501-1000,selectionType:INCLUDED),(id:G,text:1001-5000,selectionType:INCLUDED),(id:H,text:5001-10%2C000,selectionType:INCLUDED),(id:I,text:10%2C000%2B,selectionType:INCLUDED))),(type:REGION,values:List((id:102393603,text:Asia,selectionType:INCLUDED),(id:91000010,text:Oceania,selectionType:INCLUDED),(id:91000007,text:EMEA,selectionType:EXCLUDED),(id:91000006,text:DACH,selectionType:EXCLUDED),(id:102221843,text:North%20America,selectionType:INCLUDED),(id:91000005,text:Benelux,selectionType:EXCLUDED))),(type:PAST_COMPANY,values:List((id:urn%3Ali%3Aorganization%3A38373,text:Zoho,selectionType:INCLUDED,parent:(id:0))))))
