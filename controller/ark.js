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

const LinkedinSearchService = require("../service/linkedin-search");

const express = require("express");
const { User, List } = require("../model");
const {
  parseQueryParams,
  headers,
  parseCookieString,
} = require("../lib/utils");

const router = express.Router();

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

router.get("/create_list", async (req, res) => {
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

module.exports = router;
