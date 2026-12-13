const requireKey = (req, res, next) => {
  const apiKey = req.headers["x-api-key"];

  if (apiKey !== "secret") {
    return res.status(401).json({
      error: "Unauthorized",
    });
  }

  next();
};

export default requireKey;
