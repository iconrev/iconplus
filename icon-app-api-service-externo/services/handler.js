const Logger = require("../auth/logService");
const userController = require("../auth/userController");

const headersDefault = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*", // Permite qualquer origem
  "Access-Control-Allow-Credentials": "false",
  "Access-Control-Allow-Headers":
    "Content-Type,Authorization,X-Amz-Date,X-Api-Key,X-Amz-Security-Token",
  "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS", // Importante para o preflight
};

const response = (statusCode, statusMessage, body, headers) => ({
  statusCode,
  headers: {
    ...headersDefault,
    ...headers,
  },
  body: JSON.stringify({
    status: statusMessage,
    ...body,
  }),
});

// Handler principal com suporte a CORS (OPTIONS)
module.exports.handler = async (event, context) => {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: headersDefault,
      body: "",
    };
  }

  // Aqui você colocaria a lógica da sua rota, por exemplo:
  // return module.exports.Ok({ message: "API funcionando com CORS!" });

  return module.exports.NotFound({ message: "Rota não encontrada" });
};

// Funções de resposta
module.exports.Ok = (body = {}, headers = {}) =>
  response(200, "success", body, headers);

module.exports.Created = (body = {}, headers = {}) =>
  response(201, "success", body, headers);

module.exports.Error = (body = {}, headers = {}) =>
  response(500, "fatal_error", body, headers);

module.exports.Fail = (body = {}, headers = {}) =>
  response(400, "fail", body, headers);

module.exports.Unauthenticated = (body = {}, headers = {}) =>
  response(
    401,
    "unauthenticated",
    { message: "Usuário não autenticado", ...body },
    headers
  );

module.exports.BadRequest = (body = {}, headers = {}) =>
  response(400, "bad_request", body, headers);

module.exports.NotFound = (body = {}, headers = {}) =>
  response(404, "not_found", body, headers);

module.exports.Forbidden = (body = {}, headers = {}) =>
  response(403, "forbidden", body, headers);

module.exports.Exception = async (action, exception, body = {}) => {
  try {
    await Logger.exceptionError(action, exception);
  } catch (error) {
    console.error("Não foi possível inserir log de exceção");
    console.error(error);
  }

  body = {
    message: "Erro ao executar instruções no servidor.",
    ...body,
  };

  try {
    const isAdm = await userController.validateProfile(action.user.id, [
      "superadmin",
      "admin",
    ]);
    if (isAdm) {
      body.exception = exception.message;
      body.stack = exception.stack?.split("\n");
    }
  } catch (error) {
    console.error("Não foi possível validar perfil do usuário");
    console.error(error);
  }

  return response(500, Logger.STATUS?.exception || "exception", body, {});
};

module.exports.Unauthorized = async (
  action,
  body = {},
  headers = {},
  setLog = true
) => {
  if (setLog) await Logger.setLogUnauthorized(action);
  body = {
    message: "Usuário não autorizado",
    ...body,
  };
  return response(401, "unauthorized", body, headers);
};
