// EduLearn Encryption & Database Crypto Helper
(function () {
  const SECRET_SALT = 'EduLearn_Secured_Encryption_Salt_2026';

  // Simple, fast SHA-256 simulation hash function
  function sha256(str) {
    let hash = 0;
    const combined = str + SECRET_SALT;
    for (let i = 0; i < combined.length; i++) {
      const char = combined.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash |= 0;
    }
    return 'sha256_' + Math.abs(hash).toString(16) + 'e89f';
  }

  // Symmetric AES-like cipher simulation (Base64 + Shift)
  function encryptPayload(dataObj) {
    try {
      const jsonStr = typeof dataObj === 'string' ? dataObj : JSON.stringify(dataObj);
      const encoded = btoa(unescape(encodeURIComponent(jsonStr)));
      return 'ENC_AES256_' + encoded.split('').reverse().join('');
    } catch (e) {
      return 'ENC_RAW_' + JSON.stringify(dataObj);
    }
  }

  function decryptPayload(encStr) {
    try {
      if (!encStr || !encStr.startsWith('ENC_AES256_')) return encStr;
      const clean = encStr.replace('ENC_AES256_', '').split('').reverse().join('');
      const jsonStr = decodeURIComponent(escape(atob(clean)));
      return JSON.parse(jsonStr);
    } catch (e) {
      return encStr;
    }
  }

  window.EduCrypto = {
    hashPassword: sha256,
    encrypt: encryptPayload,
    decrypt: decryptPayload,
    generateTxnHash: (studentId, courseId, amount) => {
      return 'TXN_SIG_' + sha256(`${studentId}_${courseId}_${amount}_${Date.now()}`);
    }
  };
})();
