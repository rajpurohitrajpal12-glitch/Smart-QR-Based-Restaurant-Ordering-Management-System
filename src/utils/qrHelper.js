const QRCode = require('qrcode');
const crypto = require('crypto');

function generateQrToken(tableNumber) {
  const clean = String(tableNumber).replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  const rand = crypto.randomBytes(5).toString('hex').toUpperCase();
  return `QR-${clean}-${rand}`;
}

async function generateTableQrPayload(tableNumber, existingToken = null) {
  const frontendUrl = (process.env.FRONTEND_URL || 'http://localhost:5173').replace(/\/+$/, '');
  const token = existingToken || generateQrToken(tableNumber);
  const qrUrl = `${frontendUrl}/table/${token}`;

  const qrImageData = await QRCode.toDataURL(qrUrl, {
    width: 420,
    margin: 2,
    color: {
      dark: '#1A110B',
      light: '#FFF8EC'
    },
    errorCorrectionLevel: 'H'
  });

  return { token, qrUrl, qrImageData };
}

module.exports = {
  generateQrToken,
  generateTableQrPayload
};
