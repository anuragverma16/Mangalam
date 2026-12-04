const jwt = require('jsonwebtoken');

const authenticateAdmin = (request, response, next) => {
  const authorization = request.get('authorization') || '';
  const [scheme, token] = authorization.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return response.status(401).json({ message: 'Admin sign-in is required.' });
  }

  try {
    const claims = jwt.verify(token, process.env.JWT_SECRET);
    if (claims.role !== 'admin' || claims.sub !== process.env.ADMIN_EMAIL) {
      return response.status(401).json({ message: 'Your admin session is invalid.' });
    }
    next();
  } catch {
    response.status(401).json({ message: 'Your admin session has expired. Sign in again.' });
  }
};

module.exports = authenticateAdmin;
