const publicKeyEnvironmentVariable = 'REACT_APP_AUTH_PUBLIC_KEY';

const pemToDer = (pem: string) => {
  const base64 = pem
    .replace(/\\n/g, "\n") // Convert literal \n sequences to line breaks, if present
    .replace(/-----BEGIN PUBLIC KEY-----|-----END PUBLIC KEY-----/g, "")
    .replace(/\s/g, "");

  
  const invalidChars = [...new Set(base64.match(/[^A-Za-z0-9+/=]/g) ?? [])];
  console.log({
    hasBegin: pem.includes("-----BEGIN PUBLIC KEY-----"),
    hasEnd: pem.includes("-----END PUBLIC KEY-----"),
    base64Length: base64.length,
    invalidChars,
  });
  const binary = atob(base64);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
};

const toBase64 = (bytes: ArrayBuffer) => {
  const binary = String.fromCharCode(...new Uint8Array(bytes));
  return window.btoa(binary);
};

export const encryptPassword = async (password: string): Promise<string> => {
  const pem = process.env.REACT_APP_AUTH_PUBLIC_KEY;
  if (!pem) {
    throw new Error(`${publicKeyEnvironmentVariable} is not configured`);
  }

  const publicKey = await window.crypto.subtle.importKey(
    'spki',
    pemToDer(pem),
    { name: 'RSA-OAEP', hash: 'SHA-256' },
    false,
    ['encrypt']
  );
  const encrypted = await window.crypto.subtle.encrypt(
    { name: 'RSA-OAEP' },
    publicKey,
    new TextEncoder().encode(password)
  );

  return toBase64(encrypted);
};
