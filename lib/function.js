const { LogLevels } = require("./constants");

const sendResponse = ({ res, statusCode, resBody }) => {
  const path = res.req.baseUrl + res.req.path;
  let body = resBody;

  res.status(statusCode).send(body);
};

const getLogAsString = (level, args) => {
  const dateObj = new Date();
  const date = dateObj.toLocaleDateString("en-CA");
  const time = dateObj.toLocaleTimeString();

  if (args.length > 0) {
    args[0] =
      typeof args[0] === "string" && args[0].startsWith("\n")
        ? args[0].substring(1)
        : args[0];
    args[0] = `${date} ${time} ${level} NIMBUS ` + args[0];
  }

  return args
    .map((arg) => {
      if (typeof arg === "string") return arg;

      if (arg && arg.hasOwnProperty("toString")) return arg.toString();

      return JSON.stringify(arg);
    })
    .join(" ");
};

module.exports = {
  sendSuccess: ({ res, data = null, statusCode = 200 }) => {
    sendResponse({
      res,
      statusCode,
      resBody: {
        success: true,
        data,
      },
    });
  },

  sendError: ({ res, errors, message, statusCode = 200, ...args }) => {
    sendResponse({
      res,
      statusCode,
      resBody: {
        success: false,
        errors,
        message,
        ...args,
      },
    });
  },

  sendInvalidInput: ({ res, errors, message }) => {
    this.sendError({
      res,
      errors,
      message,
      statusCode: 400,
    });
  },

  sendNotFound: (req, res) => {
    res.status(404).send("Path not found");
  },

  consoleLog: (...args) => {
    const log = getLogAsString(LogLevels.INFO, args);
    console.log(log);
  },

  consoleError: (...args) => {
    const log = getLogAsString(LogLevels.ERROR, args);
    console.error(log);
  },
};
