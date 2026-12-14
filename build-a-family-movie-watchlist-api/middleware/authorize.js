
export function authorizeModification(req, res, next) {
  const user = req.user;
  const requestedUserId = req.params.userId;

  // Parent can modify any user's watchlist
  if (user.role === "parent") {
    return next();
  }

  // Child can modify only their own watchlist
  if (
    user.role === "child" &&
    String(user.id) === String(requestedUserId)
  ) {
    return next();
  }

  // Everyone else is denied
  return res.status(403).json({
    error: "Access denied"
  });
}
