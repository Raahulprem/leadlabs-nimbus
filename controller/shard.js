const {
  sendSuccess,
  sendError,
  consoleError,
  consoleLog,
} = require("../lib/function");
const {
  GENERAL_PURPOSE_ERROR_MESSAGE,
  GENERAL_PURPOSE_EXCEPTION_MESSAGE,
} = require("../lib/constants");
const fs = require("fs");
const fetch = require("node-fetch");

const LinkedinSearchService = require("../service/linkedin-search");

const express = require("express");
const { User, List } = require("../model");
const {
  parseQueryParams,
  headers,
  parseCookieString,
  delay,
} = require("../lib/utils");

const router = express.Router();

router.post("/add-linkedin-cookie", async (req, res) => {
  try {
    const user = await User.update(
      {
        li_a: req.query.li_a,
        li_at: req.query.li_at,
        li_ep_auth_context: req.query.li_ep_auth_context,
        bscookie: req.query.bscookie,
      },
      {
        where: { id: req.query.user_id || 1 },
      }
    );
    sendSuccess({
      res,
      data: user,
      statusCode: 200,
    });
  } catch (error) {
    consoleError(
      `\nAn exception occurred while Auth token from linkedin. Error:\n${error}`
    );

    if (!res.headersSent) {
      sendError({
        res,
        errors: GENERAL_PURPOSE_EXCEPTION_MESSAGE,
        message: GENERAL_PURPOSE_ERROR_MESSAGE,
        statusCode: 400,
      });
    }
  }
});

router.get("/get-user-details", async (req, res) => {
  try {
    const user = await User.findByPk(req.query.user_id || 1);
    if (user === null) {
      sendError({
        res,
        errors: GENERAL_PURPOSE_EXCEPTION_MESSAGE,
        message: GENERAL_PURPOSE_ERROR_MESSAGE,
        statusCode: 400,
      });
    }
    sendSuccess({
      res,
      data: { user: user },
      statusCode: 200,
    });
  } catch (error) {
    consoleError(
      `\nAn exception occurred while Auth token from linkedin. Error:\n${error}`
    );

    if (!res.headersSent) {
      sendError({
        res,
        errors: GENERAL_PURPOSE_EXCEPTION_MESSAGE,
        message: GENERAL_PURPOSE_ERROR_MESSAGE,
      });
    }
  }
});

router.get("/get-all-list", async (req, res) => {
  try {
    const list = await List.findAll({
      where: { user_id: req.query.user_id || 1 },
    });
    if (list === null) {
      sendError({
        res,
        errors: GENERAL_PURPOSE_EXCEPTION_MESSAGE,
        message: GENERAL_PURPOSE_ERROR_MESSAGE,
        statusCode: 400,
      });
    }
    sendSuccess({
      res,
      data: { list: list },
      statusCode: 200,
    });
  } catch (error) {
    consoleError(
      `\nAn exception occurred while Auth token from linkedin. Error:\n${error}`
    );

    if (!res.headersSent) {
      sendError({
        res,
        errors: GENERAL_PURPOSE_EXCEPTION_MESSAGE,
        message: GENERAL_PURPOSE_ERROR_MESSAGE,
        statusCode: 400,
      });
    }
  }
});

router.get("/get-list", async (req, res) => {
  try {
    const list = await List.findByPk(req.query.id || 1);
    if (list === null) {
      sendError({
        res,
        errors: GENERAL_PURPOSE_EXCEPTION_MESSAGE,
        message: GENERAL_PURPOSE_ERROR_MESSAGE,
        statusCode: 400,
      });
    }
    sendSuccess({
      res,
      data: { list: list },
      statusCode: 200,
    });
  } catch (error) {
    consoleError(
      `\nAn exception occurred while Auth token from linkedin. Error:\n${error}`
    );

    if (!res.headersSent) {
      sendError({
        res,
        errors: GENERAL_PURPOSE_EXCEPTION_MESSAGE,
        message: GENERAL_PURPOSE_ERROR_MESSAGE,
        statusCode: 400,
      });
    }
  }
});

// router.get("/get-linkedin-sales-search", async (req, res) => {
//   let list = [];
//   try {
//     const li_url_params = parseQueryParams(req.query.li_param);
//     const count = !!Number(req.query?.start)
//       ? Number(req.query?.start) * 25 + (Number(req.query?.count) || 25)
//       : Number(req.query?.count) || 25;
//     let curr_count = !!Number(req.query?.start)
//       ? Number(req.query?.start) * 25
//       : 0;
//     console.log(curr_count < count, curr_count, count);

//     const user = await User.findByPk(req.query.user_id || 1);
//     while (curr_count < count) {
//       const response = await fetch(
//         `https://www.linkedin.com/sales-api/salesApiLeadSearch?q=searchQuery&query=${li_url_params.query}&start=${curr_count}&count=25&trackingParam=(sessionId:iTFtUNpUTDCoSUEuQ9lYiA%3D%3D)&decorationId=com.linkedin.sales.deco.desktop.searchv2.LeadSearchResult-14`,
//         {
//           headers: {
//             accept: "*/*",
//             "accept-language": "en-GB,en-US;q=0.9,en;q=0.8",
//             "csrf-token": parseCookieString(
//               req.query.cookie || user.linkedin_cookie
//             )["JSESSIONID"].split('"')[1],
//             priority: "u=1, i",
//             "sec-ch-ua":
//               '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
//             "sec-ch-ua-mobile": "?0",
//             "sec-ch-ua-platform": '"macOS"',
//             "sec-fetch-dest": "empty",
//             "sec-fetch-mode": "cors",
//             "sec-fetch-site": "same-origin",
//             "x-li-identity": user.linkedin_token,
//             "x-li-lang": "en_US",
//             "x-li-page-instance":
//               "urn:li:page:d_sales2_search_people;x1fp/GISQIipD1iiqXFwaw==",
//             "x-li-track":
//               '{"clientVersion":"2.0.349","mpVersion":"2.0.349","osName":"web","timezoneOffset":5.5,"timezone":"Asia/Calcutta","deviceFormFactor":"DESKTOP","mpName":"lighthouse-web","displayDensity":2,"displayWidth":3024,"displayHeight":1964}',
//             "x-restli-protocol-version": "2.0.0",
//             cookie: req.query.cookie || user.linkedin_cookie,
//             "Referrer-Policy": "strict-origin-when-cross-origin",
//           },
//           body: null,
//           method: "GET",
//         }
//       )
//         .then((response) => {
//           // Check if the response is successful
//           if (response.status !== 200) {
//             console.log(response.status);
//             throw new Error("Network response was not ok");
//           }
//           // Parse the JSON data
//           return response.json();
//         })
//         .then(async (data) => {
//           // Do something with the data
//           const transformedList = [];

//           for (let i = 0; i < data.elements.length; i++) {
//             let urn = data.elements[i].entityUrn.split(":")[3];
//             urn = urn.substring(1, urn.length - 1).split(",");
//             let urnId = urn[0];
//             console.log(
//               `${curr_count + i}: (profileId:${urnId},authType:${
//                 urn[1]
//               },authToken:${urn[2]})`
//             );
//             await delay(2000);
//             const profile = await fetch(
//               `https://www.linkedin.com/sales-api/salesApiProfiles/(profileId:${urnId},authType:${urn[1]},authToken:${urn[2]})?decoration=%28%0A%20%20entityUrn%2C%0A%20%20objectUrn%2C%0A%20%20firstName%2C%0A%20%20lastName%2C%0A%20%20fullName%2C%0A%20%20headline%2C%0A%20%20memberBadges%2C%0A%20%20pronoun%2C%0A%20%20degree%2C%0A%20%20profileUnlockInfo%2C%0A%20%20latestTouchPointActivity%2C%0A%20%20location%2C%0A%20%20listCount%2C%0A%20%20summary%2C%0A%20%20savedLead%2C%0A%20%20defaultPosition%2C%0A%20%20contactInfo%2C%0A%20%20crmStatus%2C%0A%20%20pendingInvitation%2C%0A%20%20unlocked%2C%0A%20%20flagshipProfileUrl%2C%0A%20%20fullNamePronunciationAudio%2C%0A%20%20memorialized%2C%0A%20%20numOfConnections%2C%0A%20%20numOfSharedConnections%2C%0A%20%20showTotalConnectionsPage%2C%0A%20%20profilePictureDisplayImage%2C%0A%20%20profileBackgroundPicture%2C%0A%20%20relatedColleagueCompanyId%2C%0A%20%20blockThirdPartyDataSharing%2C%0A%20%20noteCount%2C%0A%20%20positions*%28%0A%20%20%20%20companyName%2C%0A%20%20%20%20current%2C%0A%20%20%20%20new%2C%0A%20%20%20%20description%2C%0A%20%20%20%20endedOn%2C%0A%20%20%20%20posId%2C%0A%20%20%20%20startedOn%2C%0A%20%20%20%20title%2C%0A%20%20%20%20location%2C%0A%20%20%20%20richMedia*%2C%0A%20%20%20%20companyUrn~fs_salesCompany%28entityUrn%2Cname%2CcompanyPictureDisplayImage%29%0A%20%20%29%2C%0A%20%20educations*%28%0A%20%20%20%20degree%2C%0A%20%20%20%20eduId%2C%0A%20%20%20%20endedOn%2C%0A%20%20%20%20schoolName%2C%0A%20%20%20%20startedOn%2C%0A%20%20%20%20fieldsOfStudy*%2C%0A%20%20%20%20richMedia*%2C%0A%20%20%20%20school~fs_salesSchool%28entityUrn%2ClogoId%2Cname%2Curl%2CschoolPictureDisplayImage%29%0A%20%20%29%2C%0A%20%20skills*%2C%0A%20%20languages*%0A%29`,
//               {
//                 headers: {
//                   accept: "*/*",
//                   "accept-language": "en-GB,en-US;q=0.9,en;q=0.8",
//                   "csrf-token": parseCookieString(
//                     req.query.cookie || user.linkedin_cookie
//                   )["JSESSIONID"].split('"')[1],
//                   priority: "u=1, i",
//                   "sec-ch-ua":
//                     '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
//                   "sec-ch-ua-mobile": "?0",
//                   "sec-ch-ua-platform": '"macOS"',
//                   "sec-fetch-dest": "empty",
//                   "sec-fetch-mode": "cors",
//                   "sec-fetch-site": "same-origin",
//                   "x-li-identity": user.linkedin_token,
//                   "x-li-lang": "en_US",
//                   "x-li-page-instance":
//                     "urn:li:page:d_sales2_lead_list_detail;oPsLyGNcSH69ARLyNPr3Ig==",
//                   "x-li-pem-metadata":
//                     "Sales Navigator - Lead Panel=lead-panel-display-profile-info",
//                   "x-li-track":
//                     '{"clientVersion":"2.0.432","mpVersion":"2.0.432","osName":"web","timezoneOffset":5.5,"timezone":"Asia/Calcutta","deviceFormFactor":"DESKTOP","mpName":"lighthouse-web","displayDensity":1,"displayWidth":2560,"displayHeight":1440}',
//                   "x-restli-protocol-version": "2.0.0",
//                   cookie: req.query.cookie || user.linkedin_cookie,
//                   Referer:
//                     "https://www.linkedin.com/sales/lists/people/7191205335053881346?sortCriteria=CREATED_TIME&sortOrder=DESCENDING",
//                   "Referrer-Policy": "strict-origin-when-cross-origin",
//                 },
//                 method: "GET",
//               }
//             )
//               .then((response) => {
//                 // Check if the response is successful
//                 if (response.status !== 200) {
//                   console.log(response.status);
//                   throw new Error("Network response was not ok");
//                 } else {
//                   console.log(response.status);
//                 }
//                 // Parse the JSON data
//                 return response.json();
//               })
//               .then(async (data) => {
//                 return data;
//               });

//             transformedList.push({
//               ...data.elements[i],
//               profileUrl: `https://linkedin.com/in/${urnId}`,
//               profile: profile,
//             });
//           }

//           //   console.log(data.elements);
//           list = [...list, ...transformedList];
//         })
//         .catch((error) => {
//           const jsonString = JSON.stringify(list, null, 2); // The second parameter is for pretty-printing

//           // Define the path to save the JSON file
//           const filePath = "./data.json";

//           // Write the JSON string to a file
//           fs.writeFile(filePath, jsonString, (err) => {
//             if (err) {
//               console.error("Error writing file:", err);
//             } else {
//               console.log("File has been written successfully.");
//             }
//           });
//           // Handle any errors that occurred during the fetch
//           console.error("Fetch error:", error);
//         });
//       //   console.log(response.request._header);
//       //   console.log(response);
//       // console.log(response.data);
//       curr_count = curr_count + 25;
//     }
//     const list_db = await List.create({
//       list: list,
//       user_id: req.query.user || 1,
//       linkedin_query: li_url_params.query,
//       name: req.query.name || "Untitled List",
//       count: count,
//     });

//     sendSuccess({
//       res,
//       data: { user: user, list: list_db },
//       statusCode: 200,
//     });
//   } catch (error) {
//     consoleError(
//       `\nAn exception occurred while Auth token from linkedin. Error:\n${error}`
//     );

//     if (!res.headersSent) {
//       sendError({
//         res,
//         errors: GENERAL_PURPOSE_EXCEPTION_MESSAGE,
//         message: GENERAL_PURPOSE_ERROR_MESSAGE,
//         statusCode: 400,
//       });
//     }
//   }
// });

router.get("/get-linkedin-sales-search", async (req, res) => {
  let list = [];
  try {
    const li_url_params = parseQueryParams(req.query.li_param);
    const count = !!Number(req.query?.start)
      ? Number(req.query?.start) * 25 + (Number(req.query?.count) || 25)
      : Number(req.query?.count) || 25;
    let curr_count = !!Number(req.query?.start)
      ? Number(req.query?.start) * 25
      : 0;
    console.log(curr_count < count, curr_count, count);

    const user = await User.findByPk(req.query.user_id || 1);
    console.log(user);
    while (curr_count < count) {
      const response = await fetch(
        "https://www.linkedin.com/sales-api/salesApiLeadSearch?q=searchQuery&query=(recentSearchParam:(doLogHistory:true),filters:List((type:COMPANY_HEADQUARTERS,values:List((id:103644278,text:United%20States,selectionType:INCLUDED))),(type:INDUSTRY,values:List((id:80,text:Advertising%20Services,selectionType:INCLUDED))),(type:COMPANY_HEADCOUNT,values:List((id:C,text:11-50,selectionType:INCLUDED)))))&start=0&count=25&trackingParam=(sessionId:IzbhvAT%2FRCiRMaIYkJLH5w%3D%3D)&decorationId=com.linkedin.sales.deco.desktop.searchv2.LeadSearchResult-14",
        {
          headers: {
            accept: "*/*",
            "accept-language": "en-GB,en-US;q=0.9,en;q=0.8",
            "csrf-token": "ajax:0678300723813628324",
            priority: "u=1, i",
            "sec-ch-ua":
              '"Google Chrome";v="125", "Chromium";v="125", "Not.A/Brand";v="24"',
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": '"macOS"',
            "sec-fetch-dest": "empty",
            "sec-fetch-mode": "cors",
            "sec-fetch-site": "same-origin",
            "x-li-identity":
              "dXJuOmxpOmVudGVycHJpc2VQcm9maWxlOih1cm46bGk6ZW50ZXJwcmlzZUFjY291bnQ6MTQwOTI1OTcyLDIxODk5MjgwOSk",
            "x-li-lang": "en_US",
            "x-li-page-instance":
              "urn:li:page:d_sales2_search_people;t3L6FSEVSveVinshST1GQw==",
            "x-li-track":
              '{"clientVersion":"2.0.909","mpVersion":"2.0.909","osName":"web","timezoneOffset":5.5,"timezone":"Asia/Calcutta","deviceFormFactor":"DESKTOP","mpName":"lighthouse-web","displayDensity":1,"displayWidth":2560,"displayHeight":1440}',
            "x-restli-protocol-version": "2.0.0",
            cookie:
              'bcookie="v=2&22351dbe-f252-48e5-8964-13d99d34813f"; bscookie="v=1&20240512110904a700976b-0873-4ec6-806e-24036e96d74bAQG2CivkktTDnYmKz9GuxjAXmxsaLTaU"; aam_uuid=19716153670124344492331620908892109848; JSESSIONID="ajax:0678300723813628324"; li_sugr=5a127f7b-b379-4589-9036-ac83a245fb02; s_fid=149799A4C5DA8644-2590BD7DAC9D17ED; li_theme=light; li_theme_set=app; _guid=5e249cf1-849f-40cc-91f6-3856e5f378e9; dfpfpt=ce342e6a8eff462087365db4c3e09be3; _gcl_au=1.1.1764628928.1716226096; AMCVS_14215E3D5995C57C0A495C55%40AdobeOrg=1; liap=true; PLAY_LANG=en; lang=v=2&lang=en-US; timezone=Asia/Calcutta; li_ep_auth_context=AHRhcHA9c2FsZXNOYXZpZ2F0b3IsYWlkPTE0MDkyNTk3MixpaWQ9MTY0NzE5Mzg4LHBpZD0yMTg5OTI4MDksZXhwPTE3MjA5NDg1MzE5MTIsY3VyPXRydWUsc2lkPTUzNzEwMTcwMixjaWQ9MTE5NDUyNzEwMgGxUUfvsBOTHylVw-8Wz1HxhzCIgg; li_a=AQJ2PTEmc2FsZXNfY2lkPTE2NDcxOTM4OCUzQSUzQTE2NDcxMzcxNiUzQSUzQXRpZXIxJTNBJTNBMTQwOTI1OTcyMW3LoEJ4AeSS8ZbO4fd0-xyfx7I; s_cc=true; li_at=AQEFARABAAAAABAV-DIAAAGQFgdkMwAAAZBeIJ9XVgAAs3VybjpsaTplbnRlcnByaXNlQXV0aFRva2VuOmVKeGpaQUFDanJRWUVSRE55enRoSllqbXZKZ3R3d2hpdUJ0ejFvRVpDc3l0YlF5TUFIbnFCY1k9XnVybjpsaTplbnRlcnByaXNlUHJvZmlsZToodXJuOmxpOmVudGVycHJpc2VBY2NvdW50OjE0MDkyNTk3MiwyMTg5OTI4MDkpXnVybjpsaTptZW1iZXI6NjQwNDczMDczUy4hi2ok_UQBFD5IW82JUf5DH_3mnrpUNe6qrOTCYLHjUB6Dmhr0CG-Wa9LRZOrQ7uZkmxMNS_02U65h239PDK3ZQBl4EsKemxnWJyW5Hicebh4zQjOAT4LtY06JhItpjSyMPCEqzTFk1lQWsgFnSMlqNNXX6ErlJcVcgUvzQEtc0N_OkVRg4BAPF6diQKdbBSFo0A; at_check=true; s_sq=%5B%5BB%5D%5D; PLAY_SESSION=eyJhbGciOiJIUzI1NiJ9.eyJkYXRhIjp7InNlc3Npb25faWQiOiJiOWE5ODFlYi0zOTBjLTQ3ZDMtYjRmNy1hOGIzYWM3NjdhZTF8MTcxODk3Mjc2NCIsImFsbG93bGlzdCI6Int9IiwicmVjZW50bHktc2VhcmNoZWQiOiIiLCJyZWZlcnJhbC11cmwiOiJodHRwczovL3d3dy5saW5rZWRpbi5jb20vaGVscC9saW5rZWRpbi9hbnN3ZXIvYTU0ODM2MC8iLCJyZWNlbnRseS12aWV3ZWQiOiIiLCJDUFQtaWQiOiJVw6xow7TDl8OuQMOYwobCk8OXw4bCtEIrXGIiLCJleHBlcmllbmNlIjoiIiwidHJrIjoiIn0sIm5iZiI6MTcxODk3Mjc2NCwiaWF0IjoxNzE4OTcyNzY0fQ.VIrMFnKF6SBcco2Uw8mLJ0uCeRt8vUFTLanYDVh4Z4U; AnalyticsSyncHistory=AQJlTaoSC3_5cgAAAZA6yOvi9tWyFwzMGX0K0JxK4lad7rJSeowqe799FzE0aktHyFdoNKcSO-yEgMsAa_UhBw; lms_ads=AQFlFPmADs_LNgAAAZA6yO55CR5xaSI21Kd7JITmPfK7TdFT3YAKVsJR8X--SFscCjmxhZFe9R3GFJiycNe2vHcGtHKWORgI; lms_analytics=AQFlFPmADs_LNgAAAZA6yO55CR5xaSI21Kd7JITmPfK7TdFT3YAKVsJR8X--SFscCjmxhZFe9R3GFJiycNe2vHcGtHKWORgI; SID=2ddd3b9d-9e89-40ca-beba-ee16a9d74d73; VID=V_2024_06_21_13_10822365; _uetvid=9fd841b0f53a11eeb135c5f729da5fd5; mbox=PC#83e2160be2604d95887b6d18a3bedefc.41_0#1734526859|session#a832c5ab7adf4794a5be86039b41603e#1718976719; gpv_pn=business.linkedin.com%2Fmarketing-solutions%2Fcx%2F23%2F05%2Fsuccess%2Fobjective-based-advertising-dr-d; s_tslv=1718974858712; _gcl_aw=GCL.1718974859.CjwKCAjwydSzBhBOEiwAj0XN4JycH94dohHjxiih7pDfL4bmEYK7cGT1yFhtSInhYvCcL1bB27P7bRoCaAMQAvD_BwE; _gcl_dc=GCL.1718974859.CjwKCAjwydSzBhBOEiwAj0XN4JycH94dohHjxiih7pDfL4bmEYK7cGT1yFhtSInhYvCcL1bB27P7bRoCaAMQAvD_BwE; _gcl_gs=2.1.k1$i1718974853; s_ips=826; s_plt=6.94; s_pltp=business.linkedin.com%2Fmarketing-solutions%2Fcx%2F23%2F05%2Fsuccess%2Fobjective-based-advertising-dr-d; s_tp=3700; s_ppv=business.linkedin.com%2Fmarketing-solutions%2Fcx%2F23%2F05%2Fsuccess%2Fobjective-based-advertising-dr-d%2C100%2C22%2C3692%2C4%2C4; fptctx2=taBcrIH61PuCVH7eNCyH0MJojnuUODHcZ6x9WoxhgCnRCx4DkGp2ErnBN4K9a0uUrLA88fCfENz3tjBlVK5FKm%252bYe5ylOiTr%252brJ12iqGc3EFTBHAN48VfEkGWZyLUWGakt1TiKoKbia14HaFmjt%252fdm%252f71JZDVcKHjmmqvC4%252f8Xk9tcmnfWKBogfnx0ctt9g%252fFOD7ab3ZBxE0l0W8LM9Q5aB3RxIZs9eD5ASMlY%252bJGl1z7SU7QqwcQYM9qX0P6rl0m6KId2w7NUP69YUBjY9q1us9oecq4mSNEqK7Br9qg%252bBiliWAMZVqBNQOejwkh7WYa927TtwBbZd544IDCtwI2ANynJvr4cV%252bn82mwuR%252fnM0%253d; UserMatchHistory=AQJTUHj7nK48IAAAAZBAKWXKtx-bumcWYUgF2ubgdbnOZbyz1SUNQ7g8YLJnX4TviRqus7Emr5U93Y4XF9G3rfL-hrBpb-zmSNOoBFptLoJYC-GOVmGjNAmEl01mhAd63Z5oYP1AqhpbuTu0xTceMlm-oc-DDxmTyrCOsIC2qA-MwYF3Uv0ktzGdc8Gz5lg-rNoT_6RzLDkX9TbGHU2hhWKOXyGwM3mZVHee_g0mN3bsJ0T-bkHyiSlKOAJkb9Gym_NCAfjAM0xW5AdVcVRAAuiQuJml6zAt4ewQXj_WUrOcmdaA__5UtLB3c__e9Xb4zbgnXXnH_70mcKETK7uAKIcUadijRtaenX38JFfx6PMstmidMw; AMCV_14215E3D5995C57C0A495C55%40AdobeOrg=-637568504%7CMCIDTS%7C19896%7CMCMID%7C19871369465729315462347707877681123283%7CMCAAMLH-1719668174%7C12%7CMCAAMB-1719668174%7CRKhpRz8krg2tLO6pguXWp5olkAcUniQYPHaMWWgdJ3xzPWQmdj0y%7CMCOPTOUT-1719070574s%7CNONE%7CvVersion%7C5.1.1%7CMCCIDH%7C-33354752; lidc="b=OB73:s=O:r=O:a=O:p=O:g=3366:u=916:x=1:i=1719105253:t=1719191653:v=2:sig=AQEMBFXtJkymUB0k1NRoACzBSKT9V5el"; __cf_bm=qhGhC6NMs4WKguR1wyZi83KpVAOVIWgbKlcrhD9GqIA-1719167918-1.0.1.1-Fz5o5dedvWVwLt_GjJ.HWyxtzO.qieQTxOcceT7pAPtzXP5dEl9Falb8Km0zhVnVAMmuN8xAyhXlNNWiTtwrtg; li_mc=MTsyMTsxNzE5MTY5MDQ4OzE7MDIxMklb5Q71SOp3zo9Y9bJsnBMOz+tJJgNNrDqmrP6G3is=',
            Referer:
              "https://www.linkedin.com/sales/search/people?query=(filters%3AList((type%3ACOMPANY_HEADQUARTERS%2Cvalues%3AList((id%3A103644278%2Ctext%3AUnited%2520States%2CselectionType%3AINCLUDED)))%2C(type%3AINDUSTRY%2Cvalues%3AList((id%3A80%2Ctext%3AAdvertising%2520Services%2CselectionType%3AINCLUDED)))%2C(type%3ACOMPANY_HEADCOUNT%2Cvalues%3AList((id%3AC%2Ctext%3A11-50%2CselectionType%3AINCLUDED)))))&sessionId=IzbhvAT%2FRCiRMaIYkJLH5w%3D%3D",
            "Referrer-Policy": "strict-origin-when-cross-origin",
          },
          body: null,
          method: "GET",
        }
      )
        .then((response) => {
          console.log("response");
          console.log(response);
          // Check if the response is successful
          if (response.status !== 200) {
            console.log(response.status);
            throw new Error("Network response was not ok");
          }
          // Parse the JSON data
          return response.json();
        })
        .then(async (data) => {
          // Do something with the data
          const transformedList = [];

          for (let i = 0; i < data.elements.length; i++) {
            let urn = data.elements[i].entityUrn.split(":")[3];
            urn = urn.substring(1, urn.length - 1).split(",");
            let urnId = urn[0];
            console.log(
              `${curr_count + i}: (profileId:${urnId},authType:${
                urn[1]
              },authToken:${urn[2]})`
            );
            await delay(2000);

            const profile = await fetch(
              `https://www.linkedin.com/in/${urnId}`,
              {
                headers: {
                  accept:
                    "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
                  "accept-language": "en-GB,en;q=0.9",
                  priority: "u=0, i",
                  "sec-ch-ua":
                    '"Google Chrome";v="125", "Chromium";v="125", "Not.A/Brand";v="24"',
                  "sec-ch-ua-mobile": "?0",
                  "sec-ch-ua-platform": '"macOS"',
                  "sec-fetch-dest": "document",
                  "sec-fetch-mode": "navigate",
                  "sec-fetch-site": "none",
                  "sec-fetch-user": "?1",
                  "upgrade-insecure-requests": "1",
                  cookie:
                    'JSESSIONID=ajax:1110516019465652999; lang=v=2&lang=en-us; bcookie="v=2&1cd64cc6-b3ca-434b-8d88-27e22e4ba878"; bscookie="v=1&20240621121040ff4da277-7947-45ed-869c-6c1ec61c2ee4AQG2UQWtIi9dCgBGPR9dQVWnYvUTrXkx"; li_rm=AQELKIeG4BkMxQAAAZA6toMtRFs2DnOrjsHQ8sJQ7tHXP1ayQugSLSzUj4lGw8-4Uxl5KDv76DBGFPuMLl2e0EHgzL85LRA2QTs01ayxaW8cwJ04jqpO7moL; AMCVS_14215E3D5995C57C0A495C55%40AdobeOrg=1; AMCV_14215E3D5995C57C0A495C55%40AdobeOrg=-637568504%7CMCIDTS%7C19896%7CMCMID%7C21503035920574539930799912412850118160%7CMCAAMLH-1719576765%7C9%7CMCAAMB-1719576765%7C6G1ynYcLPuiQxYZrsz_pkqfLG9yMXBpb2zX5dvJdYQJzPXImdj0y%7CMCOPTOUT-1718979165s%7CNONE%7CvVersion%7C5.1.1; aam_uuid=20965031673293901780853136521009147355; fid=AQHsTGWppxL2wAAAAZA6tqVFq4clwsgQcPts_qZV8P5u6FiCIVVBn9q3UK3h7PHWyAoyIXwCciNenQ; _gcl_au=1.1.1922459081.1718971974; li_gc=MTswOzE3MTg5NzE5ODU7MjswMjFIk4aHtfErPV9GcQjpSPgxzeWxtGq1kugC4NJT4xzGdw==; fcookie=AQGcMIo8sN1kVQAAAZA6uHvkD7durZVqtMWUpI_Xrrz1nhl3a3b2K42PYchWXFLTa17UgIK_uZIdOXXO65fY2g9WHge_HMEGu-0BC8Q-reDkUGcuwP9VpSrWvALjQcV6HpOmiFAKAPMD1JxIz4Z1t8vaZPLChNHNwXYMbLo2F-26pRbGFFV98b3B-sHtL5J83CNNyNjvJ2170rexEslCh2Fl77jFb5D2dSu-RDj7OoDB9L9zbs6hWaQUsQCoc0NAufKKd2pkqUNiETMqeXVLokpocj/rfQTlRxAF+7tCSFM+bRIZtSjjkv/WP54oH3C4rehIsIf01MdAYL9A==; li_at=AQEDAU_wqH4BIkiuAAABkDq4gUwAAAGQXsUFTFYAF2iRRoRLFAax3qjDmUQ5PbLDMsnbz-Ir45EQsJUOaQMZs0alsKVz9-IZxyPiUPxLiRW64o-izf60kJEYoDmAHqkchhLx0gKQmO2lApBQMFQqR8CH; liap=true; timezone=Asia/Calcutta; li_theme=light; li_theme_set=app; li_sugr=cf41fbf4-497f-41e8-b290-1f18cd2c12bd; _guid=e513ae0c-eb7d-4e1d-b1a6-41338282a9b9; AnalyticsSyncHistory=AQJOvkEmcAIa4QAAAZA6uIr7xx9S1k5-5NDTlnJQr7wwDR4KXbfAW1jKo1HYZ-oxLMX9S4EyvKVgAoLhn3lrQQ; dfpfpt=afda67a135884303a3ff2fd623a97f1c; sdsc=1%3A1SZM1shxDNbLt36wZwCgPgvN58iw%3D; fptctx2=taBcrIH61PuCVH7eNCyH0I1otfYAPn9VOPY9aMX8tO1dURg7p55fMMlGBrL7TK4WJXhaAIvAgphxJ0PuHoYaEOTojCvCP0Uq1yRIDyIzUarao6E4jCo8T8V%252fbE7WseL%252bfapbAoLJ%252b1fw76ahbLfdFFBHLRkUf96%252bbJOVdRt5ArssUwzmnwU3WZf76jMwx%252bDhC96exeyhso0y4dKc8oxS4Q602kpMWO4kns%252fYF%252faHL1MbhsGqiTR32zyMNSUqdyDnBVFYy%252bCTWkzjwbTDlhRXoJ89FPv4P0qPhieBVbfcBesUfsEQlVIIEU%252b%252bo%252fdWr6AV2Ay4qTZMX3jTU2c3pb8bFPOolSaIgzHMzKbSazs2mU4%253d; UserMatchHistory=AQLxaPx9Ib8vcgAAAZBGfdMz7UAz1uqro5hE10iBeR0tfAw1D6jrSF_QxDX6FdCN8suU2aLxNfogIg; lms_ads=AQHyMnhycxbseAAAAZBGfdQ4bEL69XeEqnDyqTnp29Z6vQUOmJVBuM11Qlsga-OiMzam-n-rdRnbdiG1Q3An2C7CqbppqTd2; lms_analytics=AQHyMnhycxbseAAAAZBGfdQ4bEL69XeEqnDyqTnp29Z6vQUOmJVBuM11Qlsga-OiMzam-n-rdRnbdiG1Q3An2C7CqbppqTd2; lidc="b=OB38:s=O:r=O:a=O:p=O:g=4592:u=4:x=1:i=1719169570:t=1719191421:v=2:sig=AQFOCb_k5mbShZU1sw2uzHi-vqF7ZPA-"',
                },
                referrerPolicy: "strict-origin-when-cross-origin",
                body: null,
                method: "GET",
              }
            )
              .then((response) => {
                // Check if the response is successful
                if (response.status !== 200) {
                  console.log(response.status);
                  throw new Error("Network response was not ok");
                } else {
                  console.log(response.status);
                }
                // Parse the JSON data
                return response.json();
              })
              .then(async (data) => {
                return data;
              });

            transformedList.push({
              ...data.elements[i],
              profileUrl: `https://linkedin.com/in/${urnId}`,
              profile: profile,
            });
          }

          //   console.log(data.elements);
          list = [...list, ...transformedList];
        })
        .catch((error) => {
          const jsonString = JSON.stringify(list, null, 2); // The second parameter is for pretty-printing

          // Define the path to save the JSON file
          const filePath = "./data.json";

          // Write the JSON string to a file
          fs.writeFile(filePath, jsonString, (err) => {
            if (err) {
              console.error("Error writing file:", err);
            } else {
              console.log("File has been written successfully.");
            }
          });
          // Handle any errors that occurred during the fetch
          console.error("Fetch error:", error);
        });
      //   console.log(response.request._header);
      //   console.log(response);
      // console.log(response.data);
      curr_count = curr_count + 25;
    }
    const list_db = await List.create({
      list: list,
      user_id: req.query.user || 1,
      linkedin_query: li_url_params.query,
      name: req.query.name || "Untitled List",
      count: count,
    });

    sendSuccess({
      res,
      data: { user: user, list: list_db },
      statusCode: 200,
    });
  } catch (error) {
    consoleError(
      `\nAn exception occurred while Auth token from linkedin. Error:\n${error}`
    );

    if (!res.headersSent) {
      sendError({
        res,
        errors: GENERAL_PURPOSE_EXCEPTION_MESSAGE,
        message: GENERAL_PURPOSE_ERROR_MESSAGE,
        statusCode: 400,
      });
    }
  }
});

router.get("/get-linkedin-sales-company-search", async (req, res) => {
  let list = [];
  try {
    const li_url_params = parseQueryParams(req.query.li_param);
    const count = !!Number(req.query?.start)
      ? Number(req.query?.start) * 25 + (Number(req.query?.count) || 25)
      : Number(req.query?.count) || 25;
    let curr_count = !!Number(req.query?.start)
      ? Number(req.query?.start) * 25
      : 0;
    console.log(curr_count < count, curr_count, count);

    const user = await User.findByPk(req.query.user_id || 1);
    while (curr_count < count) {
      const response = await fetch(
        `https://www.linkedin.com/sales-api/salesApiLeadSearch?q=searchQuery&query=${li_url_params.query}&start=${curr_count}&count=25&trackingParam=(sessionId:iTFtUNpUTDCoSUEuQ9lYiA%3D%3D)&decorationId=com.linkedin.sales.deco.desktop.searchv2.LeadSearchResult-14`,
        {
          headers: {
            accept: "*/*",
            "accept-language": "en-GB,en-US;q=0.9,en;q=0.8",
            "csrf-token": parseCookieString(
              req.query.cookie || user.linkedin_cookie
            )["JSESSIONID"].split('"')[1],
            priority: "u=1, i",
            "sec-ch-ua":
              '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": '"macOS"',
            "sec-fetch-dest": "empty",
            "sec-fetch-mode": "cors",
            "sec-fetch-site": "same-origin",
            "x-li-identity": user.linkedin_token,
            "x-li-lang": "en_US",
            "x-li-page-instance":
              "urn:li:page:d_sales2_search_people;x1fp/GISQIipD1iiqXFwaw==",
            "x-li-track":
              '{"clientVersion":"2.0.349","mpVersion":"2.0.349","osName":"web","timezoneOffset":5.5,"timezone":"Asia/Calcutta","deviceFormFactor":"DESKTOP","mpName":"lighthouse-web","displayDensity":2,"displayWidth":3024,"displayHeight":1964}',
            "x-restli-protocol-version": "2.0.0",
            cookie: req.query.cookie || user.linkedin_cookie,
            "Referrer-Policy": "strict-origin-when-cross-origin",
          },
          body: null,
          method: "GET",
        }
      )
        .then((response) => {
          // Check if the response is successful
          if (response.status !== 200) {
            console.log(response.status);
            throw new Error("Network response was not ok");
          }
          // Parse the JSON data
          return response.json();
        })
        .then(async (data) => {
          // Do something with the data
          const transformedList = [];

          for (let i = 0; i < data.elements.length; i++) {
            let urn = data.elements[i].entityUrn.split(":")[3];
            urn = urn.substring(1, urn.length - 1).split(",");
            let urnId = urn[0];
            console.log(
              `${curr_count + i}: (profileId:${urnId},authType:${
                urn[1]
              },authToken:${urn[2]})`
            );
            await delay(2000);
            const profile = await fetch(
              `https://www.linkedin.com/sales-api/salesApiProfiles/(profileId:${urnId},authType:${urn[1]},authToken:${urn[2]})?decoration=%28%0A%20%20entityUrn%2C%0A%20%20objectUrn%2C%0A%20%20firstName%2C%0A%20%20lastName%2C%0A%20%20fullName%2C%0A%20%20headline%2C%0A%20%20memberBadges%2C%0A%20%20pronoun%2C%0A%20%20degree%2C%0A%20%20profileUnlockInfo%2C%0A%20%20latestTouchPointActivity%2C%0A%20%20location%2C%0A%20%20listCount%2C%0A%20%20summary%2C%0A%20%20savedLead%2C%0A%20%20defaultPosition%2C%0A%20%20contactInfo%2C%0A%20%20crmStatus%2C%0A%20%20pendingInvitation%2C%0A%20%20unlocked%2C%0A%20%20flagshipProfileUrl%2C%0A%20%20fullNamePronunciationAudio%2C%0A%20%20memorialized%2C%0A%20%20numOfConnections%2C%0A%20%20numOfSharedConnections%2C%0A%20%20showTotalConnectionsPage%2C%0A%20%20profilePictureDisplayImage%2C%0A%20%20profileBackgroundPicture%2C%0A%20%20relatedColleagueCompanyId%2C%0A%20%20blockThirdPartyDataSharing%2C%0A%20%20noteCount%2C%0A%20%20positions*%28%0A%20%20%20%20companyName%2C%0A%20%20%20%20current%2C%0A%20%20%20%20new%2C%0A%20%20%20%20description%2C%0A%20%20%20%20endedOn%2C%0A%20%20%20%20posId%2C%0A%20%20%20%20startedOn%2C%0A%20%20%20%20title%2C%0A%20%20%20%20location%2C%0A%20%20%20%20richMedia*%2C%0A%20%20%20%20companyUrn~fs_salesCompany%28entityUrn%2Cname%2CcompanyPictureDisplayImage%29%0A%20%20%29%2C%0A%20%20educations*%28%0A%20%20%20%20degree%2C%0A%20%20%20%20eduId%2C%0A%20%20%20%20endedOn%2C%0A%20%20%20%20schoolName%2C%0A%20%20%20%20startedOn%2C%0A%20%20%20%20fieldsOfStudy*%2C%0A%20%20%20%20richMedia*%2C%0A%20%20%20%20school~fs_salesSchool%28entityUrn%2ClogoId%2Cname%2Curl%2CschoolPictureDisplayImage%29%0A%20%20%29%2C%0A%20%20skills*%2C%0A%20%20languages*%0A%29`,
              {
                headers: {
                  accept: "*/*",
                  "accept-language": "en-GB,en-US;q=0.9,en;q=0.8",
                  "csrf-token": parseCookieString(
                    req.query.cookie || user.linkedin_cookie
                  )["JSESSIONID"].split('"')[1],
                  priority: "u=1, i",
                  "sec-ch-ua":
                    '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
                  "sec-ch-ua-mobile": "?0",
                  "sec-ch-ua-platform": '"macOS"',
                  "sec-fetch-dest": "empty",
                  "sec-fetch-mode": "cors",
                  "sec-fetch-site": "same-origin",
                  "x-li-identity": user.linkedin_token,
                  "x-li-lang": "en_US",
                  "x-li-page-instance":
                    "urn:li:page:d_sales2_lead_list_detail;oPsLyGNcSH69ARLyNPr3Ig==",
                  "x-li-pem-metadata":
                    "Sales Navigator - Lead Panel=lead-panel-display-profile-info",
                  "x-li-track":
                    '{"clientVersion":"2.0.432","mpVersion":"2.0.432","osName":"web","timezoneOffset":5.5,"timezone":"Asia/Calcutta","deviceFormFactor":"DESKTOP","mpName":"lighthouse-web","displayDensity":1,"displayWidth":2560,"displayHeight":1440}',
                  "x-restli-protocol-version": "2.0.0",
                  cookie: req.query.cookie || user.linkedin_cookie,
                  Referer:
                    "https://www.linkedin.com/sales/lists/people/7191205335053881346?sortCriteria=CREATED_TIME&sortOrder=DESCENDING",
                  "Referrer-Policy": "strict-origin-when-cross-origin",
                },
                method: "GET",
              }
            )
              .then((response) => {
                // Check if the response is successful
                if (response.status !== 200) {
                  console.log(response.status);
                  throw new Error("Network response was not ok");
                } else {
                  console.log(response.status);
                }
                // Parse the JSON data
                return response.json();
              })
              .then(async (data) => {
                return data;
              });

            transformedList.push({
              ...data.elements[i],
              profileUrl: `https://linkedin.com/in/${urnId}`,
              profile: profile,
            });
          }

          //   console.log(data.elements);
          list = [...list, ...transformedList];
        })
        .catch((error) => {
          const jsonString = JSON.stringify(list, null, 2); // The second parameter is for pretty-printing

          // Define the path to save the JSON file
          const filePath = "./data.json";

          // Write the JSON string to a file
          fs.writeFile(filePath, jsonString, (err) => {
            if (err) {
              console.error("Error writing file:", err);
            } else {
              console.log("File has been written successfully.");
            }
          });
          // Handle any errors that occurred during the fetch
          console.error("Fetch error:", error);
        });
      //   console.log(response.request._header);
      //   console.log(response);
      // console.log(response.data);
      curr_count = curr_count + 25;
    }
    const list_db = await List.create({
      list: list,
      user_id: req.query.user || 1,
      linkedin_query: li_url_params.query,
      name: req.query.name || "Untitled List",
      count: count,
    });

    sendSuccess({
      res,
      data: { user: user, list: list_db },
      statusCode: 200,
    });
  } catch (error) {
    consoleError(
      `\nAn exception occurred while Auth token from linkedin. Error:\n${error}`
    );

    if (!res.headersSent) {
      sendError({
        res,
        errors: GENERAL_PURPOSE_EXCEPTION_MESSAGE,
        message: GENERAL_PURPOSE_ERROR_MESSAGE,
        statusCode: 400,
      });
    }
  }
});

module.exports = router;

// fetch(
//   "https://www.linkedin.com/sales-api/salesApiLeadSearch?q=searchQuery&query=(recentSearchParam:(doLogHistory:true),filters:List((type:COMPANY_HEADQUARTERS,values:List((id:103644278,text:United%20States,selectionType:INCLUDED))),(type:INDUSTRY,values:List((id:80,text:Advertising%20Services,selectionType:INCLUDED))),(type:COMPANY_HEADCOUNT,values:List((id:C,text:11-50,selectionType:INCLUDED)))))&start=0&count=25&trackingParam=(sessionId:IzbhvAT%2FRCiRMaIYkJLH5w%3D%3D)&decorationId=com.linkedin.sales.deco.desktop.searchv2.LeadSearchResult-14",
//   {
//     headers: {
//       accept: "*/*",
//       "accept-language": "en-GB,en-US;q=0.9,en;q=0.8",
//       "csrf-token": "ajax:0678300723813628324",
//       priority: "u=1, i",
//       "sec-ch-ua":
//         '"Google Chrome";v="125", "Chromium";v="125", "Not.A/Brand";v="24"',
//       "sec-ch-ua-mobile": "?0",
//       "sec-ch-ua-platform": '"macOS"',
//       "sec-fetch-dest": "empty",
//       "sec-fetch-mode": "cors",
//       "sec-fetch-site": "same-origin",
//       "x-li-identity":
//         "dXJuOmxpOmVudGVycHJpc2VQcm9maWxlOih1cm46bGk6ZW50ZXJwcmlzZUFjY291bnQ6MTQwOTI1OTcyLDIxODk5MjgwOSk",
//       "x-li-lang": "en_US",
//       "x-li-page-instance":
//         "urn:li:page:d_sales2_search_people;hr1QHqTnT0ODS1DgUG6bmQ==",
//       "x-li-track":
//         '{"clientVersion":"2.0.897","mpVersion":"2.0.897","osName":"web","timezoneOffset":5.5,"timezone":"Asia/Calcutta","deviceFormFactor":"DESKTOP","mpName":"lighthouse-web","displayDensity":2,"displayWidth":3024,"displayHeight":1964}',
//       "x-restli-protocol-version": "2.0.0",
//     },
//     referrer:
//       "https://www.linkedin.com/sales/search/people?query=(filters%3AList((type%3ACOMPANY_HEADQUARTERS%2Cvalues%3AList((id%3A103644278%2Ctext%3AUnited%2520States%2CselectionType%3AINCLUDED)))%2C(type%3AINDUSTRY%2Cvalues%3AList((id%3A80%2Ctext%3AAdvertising%2520Services%2CselectionType%3AINCLUDED)))%2C(type%3ACOMPANY_HEADCOUNT%2Cvalues%3AList((id%3AC%2Ctext%3A11-50%2CselectionType%3AINCLUDED)))))&sessionId=IzbhvAT%2FRCiRMaIYkJLH5w%3D%3D",
//     referrerPolicy: "strict-origin-when-cross-origin",
//     body: null,
//     method: "GET",
//     mode: "cors",
//     credentials: "include",
//   }
// );

// curl 'https://www.linkedin.com/in/ACwAADLz8_8BdJIO79zgukXDiJGrA07wqtUigoc' \
//   -H 'Upgrade-Insecure-Requests: 1' \
//   -H 'User-Agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36' \
//   -H 'sec-ch-ua: "Google Chrome";v="125", "Chromium";v="125", "Not.A/Brand";v="24"' \
//   -H 'sec-ch-ua-mobile: ?0' \
//   -H 'sec-ch-ua-platform: "macOS"'

//   curl 'https://www.linkedin.com/sales-api/salesApiLeadSearch?q=searchQuery&query=(recentSearchParam:(doLogHistory:true),filters:List((type:COMPANY_HEADQUARTERS,values:List((id:103644278,text:United%20States,selectionType:INCLUDED))),(type:INDUSTRY,values:List((id:80,text:Advertising%20Services,selectionType:INCLUDED))),(type:COMPANY_HEADCOUNT,values:List((id:C,text:11-50,selectionType:INCLUDED)))))&start=0&count=25&trackingParam=(sessionId:IzbhvAT%2FRCiRMaIYkJLH5w%3D%3D)&decorationId=com.linkedin.sales.deco.desktop.searchv2.LeadSearchResult-14' \
//   -H 'accept: */*' \
//   -H 'cookie: bcookie="v=2&22351dbe-f252-48e5-8964-13d99d34813f"; bscookie="v=1&20240512110904a700976b-0873-4ec6-806e-24036e96d74bAQG2CivkktTDnYmKz9GuxjAXmxsaLTaU"; aam_uuid=19716153670124344492331620908892109848; JSESSIONID="ajax:0678300723813628324"; li_sugr=5a127f7b-b379-4589-9036-ac83a245fb02; s_fid=149799A4C5DA8644-2590BD7DAC9D17ED; li_theme=light; li_theme_set=app; _guid=5e249cf1-849f-40cc-91f6-3856e5f378e9; dfpfpt=ce342e6a8eff462087365db4c3e09be3; _gcl_au=1.1.1764628928.1716226096; AMCVS_14215E3D5995C57C0A495C55%40AdobeOrg=1; liap=true; PLAY_LANG=en; lang=v=2&lang=en-US; timezone=Asia/Calcutta; li_ep_auth_context=AHRhcHA9c2FsZXNOYXZpZ2F0b3IsYWlkPTE0MDkyNTk3MixpaWQ9MTY0NzE5Mzg4LHBpZD0yMTg5OTI4MDksZXhwPTE3MjA5NDg1MzE5MTIsY3VyPXRydWUsc2lkPTUzNzEwMTcwMixjaWQ9MTE5NDUyNzEwMgGxUUfvsBOTHylVw-8Wz1HxhzCIgg; li_a=AQJ2PTEmc2FsZXNfY2lkPTE2NDcxOTM4OCUzQSUzQTE2NDcxMzcxNiUzQSUzQXRpZXIxJTNBJTNBMTQwOTI1OTcyMW3LoEJ4AeSS8ZbO4fd0-xyfx7I; s_cc=true; li_at=AQEFARABAAAAABAV-DIAAAGQFgdkMwAAAZBeIJ9XVgAAs3VybjpsaTplbnRlcnByaXNlQXV0aFRva2VuOmVKeGpaQUFDanJRWUVSRE55enRoSllqbXZKZ3R3d2hpdUJ0ejFvRVpDc3l0YlF5TUFIbnFCY1k9XnVybjpsaTplbnRlcnByaXNlUHJvZmlsZToodXJuOmxpOmVudGVycHJpc2VBY2NvdW50OjE0MDkyNTk3MiwyMTg5OTI4MDkpXnVybjpsaTptZW1iZXI6NjQwNDczMDczUy4hi2ok_UQBFD5IW82JUf5DH_3mnrpUNe6qrOTCYLHjUB6Dmhr0CG-Wa9LRZOrQ7uZkmxMNS_02U65h239PDK3ZQBl4EsKemxnWJyW5Hicebh4zQjOAT4LtY06JhItpjSyMPCEqzTFk1lQWsgFnSMlqNNXX6ErlJcVcgUvzQEtc0N_OkVRg4BAPF6diQKdbBSFo0A; at_check=true; s_sq=%5B%5BB%5D%5D; AMCV_14215E3D5995C57C0A495C55%40AdobeOrg=-637568504%7CMCIDTS%7C19896%7CMCMID%7C19871369465729315462347707877681123283%7CMCAAMLH-1719577552%7C12%7CMCAAMB-1719577552%7CRKhpRz8krg2tLO6pguXWp5olkAcUniQYPHaMWWgdJ3xzPWQmdj0y%7CMCOPTOUT-1718979952s%7CNONE%7CvVersion%7C5.1.1%7CMCCIDH%7C-33354752; PLAY_SESSION=eyJhbGciOiJIUzI1NiJ9.eyJkYXRhIjp7InNlc3Npb25faWQiOiJiOWE5ODFlYi0zOTBjLTQ3ZDMtYjRmNy1hOGIzYWM3NjdhZTF8MTcxODk3Mjc2NCIsImFsbG93bGlzdCI6Int9IiwicmVjZW50bHktc2VhcmNoZWQiOiIiLCJyZWZlcnJhbC11cmwiOiJodHRwczovL3d3dy5saW5rZWRpbi5jb20vaGVscC9saW5rZWRpbi9hbnN3ZXIvYTU0ODM2MC8iLCJyZWNlbnRseS12aWV3ZWQiOiIiLCJDUFQtaWQiOiJVw6xow7TDl8OuQMOYwobCk8OXw4bCtEIrXGIiLCJleHBlcmllbmNlIjoiIiwidHJrIjoiIn0sIm5iZiI6MTcxODk3Mjc2NCwiaWF0IjoxNzE4OTcyNzY0fQ.VIrMFnKF6SBcco2Uw8mLJ0uCeRt8vUFTLanYDVh4Z4U; fptctx2=taBcrIH61PuCVH7eNCyH0MJojnuUODHcZ6x9WoxhgCnRCx4DkGp2ErnBN4K9a0uUrLA88fCfENz3tjBlVK5FKm%252bYe5ylOiTr%252brJ12iqGc3EFTBHAN48VfEkGWZyLUWGakt1TiKoKbia14HaFmjt%252fdsfS5EmXdzbUYxpg%252bVCc7Gc6uzMMf63g3VPgyrfqk%252ftHB7Y2Rccggtmm30a19Ls87UKjHEQ4Kxe4ZQlVl85udRBGBXCpTAQrwmHrH3d93xLagblprtS62N0F27dKi%252bEljz0QuxUXtMTzMwQvxPYFL54nleW9ur9QWbkt%252f9OFtVyihivQpYfygwvCZ14XhrRuLpW1gI6whdU5%252bmS0YDfTaVE%253d; UserMatchHistory=AQK1I-h5wy5cTQAAAZA6yOvhVW5Va_Nxw-u-rPheWZLxuxXX4jmrstS8Uijri_waI-kuBPD1NgEaQC4_hU6A0wlPaozW39Ifhd8ZIRCCRUnj9tlF8q0v9_CstuWVVqNFzjimDxL9N5b1m2COZnhAzQ-vOfGKWL6TVMxAxob89I-9nxP98h6BEQ2EaQ8MhXGtsAeTZ1RARdf9h84vrgfc34t-tHi5P35sqkiMbqFSMDIIctPjyif4XqzPT44HgZ6cE7utZ7VJd9yqc_OGmZTS5YkKgIjph1DOp5E81HLKr-YfF0tmQQq-fB3Ehsf1WjDt_pWClqmpV59RhNigvgSA7DYTC6T2iXQ4qsvh7kmwiRvnKMXPhg; AnalyticsSyncHistory=AQJlTaoSC3_5cgAAAZA6yOvi9tWyFwzMGX0K0JxK4lad7rJSeowqe799FzE0aktHyFdoNKcSO-yEgMsAa_UhBw; lms_ads=AQFlFPmADs_LNgAAAZA6yO55CR5xaSI21Kd7JITmPfK7TdFT3YAKVsJR8X--SFscCjmxhZFe9R3GFJiycNe2vHcGtHKWORgI; lms_analytics=AQFlFPmADs_LNgAAAZA6yO55CR5xaSI21Kd7JITmPfK7TdFT3YAKVsJR8X--SFscCjmxhZFe9R3GFJiycNe2vHcGtHKWORgI; SID=2ddd3b9d-9e89-40ca-beba-ee16a9d74d73; VID=V_2024_06_21_13_10822365; _uetsid=4dc5eee02fce11ef91f0211b24c8c67f; _uetvid=9fd841b0f53a11eeb135c5f729da5fd5; mbox=PC#83e2160be2604d95887b6d18a3bedefc.41_0#1734526859|session#a832c5ab7adf4794a5be86039b41603e#1718976719; gpv_pn=business.linkedin.com%2Fmarketing-solutions%2Fcx%2F23%2F05%2Fsuccess%2Fobjective-based-advertising-dr-d; s_tslv=1718974858712; _gcl_aw=GCL.1718974859.CjwKCAjwydSzBhBOEiwAj0XN4JycH94dohHjxiih7pDfL4bmEYK7cGT1yFhtSInhYvCcL1bB27P7bRoCaAMQAvD_BwE; _gcl_dc=GCL.1718974859.CjwKCAjwydSzBhBOEiwAj0XN4JycH94dohHjxiih7pDfL4bmEYK7cGT1yFhtSInhYvCcL1bB27P7bRoCaAMQAvD_BwE; _gcl_gs=2.1.k1$i1718974853; s_ips=826; s_plt=6.94; s_pltp=business.linkedin.com%2Fmarketing-solutions%2Fcx%2F23%2F05%2Fsuccess%2Fobjective-based-advertising-dr-d; s_tp=3700; s_ppv=business.linkedin.com%2Fmarketing-solutions%2Fcx%2F23%2F05%2Fsuccess%2Fobjective-based-advertising-dr-d%2C100%2C22%2C3692%2C4%2C4; li_mc=MTsyMTsxNzE4OTc1NjUwOzE7MDIxSlL71YUDkviMB/rLV/I/DgRq2W55ygkxODo0CgPHbNo=; lidc="b=OB73:s=O:r=O:a=O:p=O:g=3366:u=914:x=1:i=1718975771:t=1719056157:v=2:sig=AQE0_wbh_NHOmV5XVvP4ZkZ1YWYG04a8"' \
//   -H 'csrf-token: ajax:0678300723813628324' \
//   -H 'sec-fetch-dest: empty' \
//   -H 'sec-fetch-mode: cors' \
//   -H 'sec-fetch-site: same-origin' \
//   -H 'user-agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36' \
//   -H 'x-li-identity: dXJuOmxpOmVudGVycHJpc2VQcm9maWxlOih1cm46bGk6ZW50ZXJwcmlzZUFjY291bnQ6MTQwOTI1OTcyLDIxODk5MjgwOSk' \
//   -H 'x-li-track: {"clientVersion":"2.0.897","mpVersion":"2.0.897","osName":"web","timezoneOffset":5.5,"timezone":"Asia/Calcutta","deviceFormFactor":"DESKTOP","mpName":"lighthouse-web","displayDensity":2,"displayWidth":3024,"displayHeight":1964}' \
//   -H 'x-restli-protocol-version: 2.0.0'

// fetch(
//   `https://www.linkedin.com/sales-api/salesApiLeadSearch?q=searchQuery&query=${li_url_params.query}&start=${curr_count}&count=25&trackingParam=(sessionId:iTFtUNpUTDCoSUEuQ9lYiA%3D%3D)&decorationId=com.linkedin.sales.deco.desktop.searchv2.LeadSearchResult-14`,
//   {
//     headers: {
//       accept: "*/*",
//       "accept-language": "en-GB,en-US;q=0.9,en;q=0.8",
//       "csrf-token": parseCookieString(
//         req.query.cookie || user.linkedin_cookie
//       )["JSESSIONID"].split('"')[1],
//       priority: "u=1, i",
//       "sec-ch-ua":
//         '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
//       "sec-ch-ua-mobile": "?0",
//       "sec-ch-ua-platform": '"macOS"',
//       "sec-fetch-dest": "empty",
//       "sec-fetch-mode": "cors",
//       "sec-fetch-site": "same-origin",
//       "x-li-identity": user.linkedin_token,
//       "x-li-lang": "en_US",
//       "x-li-page-instance":
//         "urn:li:page:d_sales2_search_people;x1fp/GISQIipD1iiqXFwaw==",
//       "x-li-track":
//         '{"clientVersion":"2.0.349","mpVersion":"2.0.349","osName":"web","timezoneOffset":5.5,"timezone":"Asia/Calcutta","deviceFormFactor":"DESKTOP","mpName":"lighthouse-web","displayDensity":2,"displayWidth":3024,"displayHeight":1964}',
//       "x-restli-protocol-version": "2.0.0",
//       cookie: req.query.cookie || user.linkedin_cookie,
//       "Referrer-Policy": "strict-origin-when-cross-origin",
//     },
//     body: null,
//     method: "GET",
//   }
// )
