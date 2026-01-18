const { VerifyToken } = require("../utils/jwt");

async function AuthMiddleware(req, res, next) {
  try {
    const Token = req.header("Authorization");
    if (!Token) {
      return res.status(401).json({
        message: "Token required in header",
      });
    }

    const bearer_token = Token.split(" ")[1];
    if (!bearer_token) {
      return res.status(401).json({
        message: "No token provided",
      });
    }

    const result = await VerifyToken(bearer_token);

    if (!result.valid) {
      return res.status(401).json({
        message: "Invalid or expired token",
      });
    }

    req.user = result.user;
    next();
  } catch (err) {
    console.log("Auth Middleware error", err);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}
async function AdminAuthMiddleware(req, res, next) {
  try {
    const Token = req.header("Authorization");
    if (!Token) {
      return res.status(401).json({
        message: "Token required in header",
      });
    }

    const bearer_token = Token.split(" ")[1];
    if (!bearer_token) {
      return res.status(401).json({
        message: "No token provided",
      });
    }

    const result = await VerifyToken(bearer_token);

    if (!result.valid) {
      return res.status(401).json({
        message: "Invalid or expired token",
      });
    }

    if(result.user.role != "admin"){
        return res.status(401).json({
            message: "user is unauthorized"
        })
    }

    req.user = result.user;
    next();
  } catch (err) {
    console.log("Admin Auth Middleware error", err);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

module.exports = {AuthMiddleware, AdminAuthMiddleware}