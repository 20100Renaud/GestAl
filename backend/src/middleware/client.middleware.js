export function requireClient(req, res, next) {
  if (req.user.role !== "PRO") {
    return res.status(403).json({
      error: "Client access required",
    });
  }

  next();
}
