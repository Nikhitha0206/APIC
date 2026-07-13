export const successResponse = (
  res,
  message = 'Request completed successfully',
  data = null,
  statusCode = 200,
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};