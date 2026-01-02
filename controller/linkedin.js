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
const LinkedinService = require("../service/linkedin");

const express = require("express");
const { User } = require("../model");

const router = express.Router();

router.post("/create-linkedin-auth-token", async (req, res) => {
  try {
    const response = await LinkedinService.salesApiPrimaryIdentity(
      req.query.cookie
    );

    if (response.status !== 200) {
      consoleError(
        `\nGet Auth token from linkedin failed. Response:\n`,
        response.data
      );
      sendError({
        res,
        errors: response.data?.reason,
        message: GENERAL_PURPOSE_ERROR_MESSAGE,
        statusCode: response.status,
      });
      return;
    }

    consoleLog(`\nAuth token from linkedin has been sucessfully from linkedin`);
    const user = await User.update(
      {
        linkedin_token: response.data.primaryIdentity,
        linkedin_cookie: req.query.cookie,
      },
      {
        where: { id: req.query.user || 1 },
      }
    );
    sendSuccess({
      res,
      data: response.data,
      statusCode: response.status,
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

module.exports = router;
