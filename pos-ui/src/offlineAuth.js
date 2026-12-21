import { offlineDb } from "./offlineDb";

const SESSION_MAX_AGE_MS =
  7 * 24 * 60 * 60 * 1000;

const PBKDF2_ITERATIONS = 210000;

const normalizeEmail = value =>
  String(value || "")
    .trim()
    .toLowerCase();

const bytesToBase64 = bytes =>
  btoa(
    Array.from(bytes, byte =>
      String.fromCharCode(byte)
    ).join("")
  );

const base64ToBytes = value =>
  Uint8Array.from(
    atob(value),
    character => character.charCodeAt(0)
  );

const deriveVerifier = async (
  password,
  salt,
  iterations = PBKDF2_ITERATIONS
) => {
  const passwordKey =
    await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(password),
      "PBKDF2",
      false,
      ["deriveBits"]
    );

  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt,
      iterations
    },
    passwordKey,
    256
  );

  return new Uint8Array(bits);
};

const valuesMatch = (left, right) => {
  if (left.length !== right.length) {
    return false;
  }

  let difference = 0;

  for (let index = 0; index < left.length; index += 1) {
    difference |= left[index] ^ right[index];
  }

  return difference === 0;
};

const getTokenExpiration = token => {
  try {
    const payloadPart = token.split(".")[1];

    if (!payloadPart) {
      return null;
    }

    const normalized = payloadPart
      .replace(/-/g, "+")
      .replace(/_/g, "/")
      .padEnd(
        Math.ceil(payloadPart.length / 4) * 4,
        "="
      );

    const payload = JSON.parse(atob(normalized));

    return Number.isFinite(Number(payload.exp))
      ? Number(payload.exp) * 1000
      : null;
  } catch (error) {
    console.warn(
      "COULD NOT READ CACHED TOKEN EXPIRATION:",
      error
    );

    return null;
  }
};

export const rememberVerifiedLogin = async (
  email,
  password,
  userData
) => {
  if (!crypto?.subtle || !userData?.access_token) {
    return;
  }

  const normalizedEmail = normalizeEmail(email);
  const salt = crypto.getRandomValues(
    new Uint8Array(16)
  );
  const verifier = await deriveVerifier(
    password,
    salt
  );

  await offlineDb.offlineSessions.put({
    email: normalizedEmail,
    store_id: userData.store_id,
    salt: bytesToBase64(salt),
    verifier: bytesToBase64(verifier),
    iterations: PBKDF2_ITERATIONS,
    user_data: userData,
    verified_at: new Date().toISOString()
  });
};

export const authenticateOffline = async (
  email,
  password
) => {
  if (!crypto?.subtle) {
    return { status: "unavailable" };
  }

  const session =
    await offlineDb.offlineSessions.get(
      normalizeEmail(email)
    );

  if (!session) {
    return { status: "not_found" };
  }

  const verifiedAt = new Date(
    session.verified_at
  ).getTime();
  const tokenExpiration = getTokenExpiration(
    session.user_data?.access_token || ""
  );
  const now = Date.now();

  if (
    !Number.isFinite(verifiedAt) ||
    now - verifiedAt > SESSION_MAX_AGE_MS ||
    !tokenExpiration ||
    tokenExpiration <= now
  ) {
    return { status: "expired" };
  }

  const submittedVerifier =
    await deriveVerifier(
      password,
      base64ToBytes(session.salt),
      session.iterations
    );
  const savedVerifier = base64ToBytes(
    session.verifier
  );

  if (!valuesMatch(submittedVerifier, savedVerifier)) {
    return { status: "invalid" };
  }

  return {
    status: "success",
    userData: session.user_data
  };
};
