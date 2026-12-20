export const getSessionStatus = (req, res) => {
  return res.status(200).json({
    status: 'success',
    message: 'Estructura inicial de sesiones operativa'
  });
};
