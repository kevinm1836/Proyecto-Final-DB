// Guardia 2: solo deja pasar a los ADMIN (va después de authMiddleware)
module.exports = (req, res, next) => {
  if (req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Solo los administradores pueden hacer esto" });
  }
  next();
};