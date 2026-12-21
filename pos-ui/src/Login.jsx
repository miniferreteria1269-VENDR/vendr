import { useState } from "react";

import {
  COLORS,
  card,
  btnPrimary,
  btnSecondary,
  input
} from "./uiStyles";

import {
  useLang
} from "./LanguageContext";

import {
  authenticateOffline,
  rememberVerifiedLogin
} from "./offlineAuth";

const API =
  "https://vendr-onkr.onrender.com";

export default function Login({
  onLogin,
  switchToSignup
}) {
  const {
    t,
    lang,
    changeLang
  } = useLang();

  const [
    email,
    setEmail
  ] = useState("");

  const [
    password,
    setPassword
  ] = useState("");

  const [
    loading,
    setLoading
  ] = useState(false);

  const handleLogin = async event => {
    if (event) {
      event.preventDefault();
    }

    if (loading) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API}/login`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify({
            email: email.trim(),
            password
          })
        }
      );

      let data = {};

      try {
        data = await response.json();
      } catch (parseError) {
        console.error(
          "LOGIN RESPONSE PARSE ERROR:",
          parseError
        );
      }

      if (!response.ok) {
        alert(
          data.detail ||
          "Login failed"
        );

        return;
      }

      if (!data.access_token) {
        console.error(
          "LOGIN RESPONSE MISSING ACCESS TOKEN:",
          data
        );

        alert(
          "Login succeeded, but no access token was returned."
        );

        return;
      }

      localStorage.removeItem(
        "tickets"
      );

      localStorage.removeItem(
        "activeTicket"
      );

      localStorage.setItem(
        "vendr_access_token",
        data.access_token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data)
      );

      try {
        await rememberVerifiedLogin(
          email,
          password,
          data
        );
      } catch (cacheError) {
        console.error(
          "COULD NOT SAVE OFFLINE LOGIN:",
          cacheError
        );
      }

      onLogin(data);

    } catch (error) {
      console.error(
        "LOGIN ERROR:",
        error
      );

      try {
        const offlineResult =
          await authenticateOffline(
            email,
            password
          );

        if (
          offlineResult.status ===
          "success"
        ) {
          const cachedUser =
            offlineResult.userData;

          localStorage.setItem(
            "vendr_access_token",
            cachedUser.access_token
          );

          localStorage.setItem(
            "user",
            JSON.stringify(cachedUser)
          );

          onLogin(cachedUser);
          return;
        }

        const messageKey =
          offlineResult.status === "invalid"
            ? "offline_login_invalid"
            : offlineResult.status === "expired"
              ? "offline_login_expired"
              : "offline_login_unavailable";

        alert(t(messageKey));
      } catch (offlineError) {
        console.error(
          "OFFLINE LOGIN ERROR:",
          offlineError
        );

        alert(
          t("offline_login_unavailable")
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          COLORS.background ||
          "#0f1115"
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          ...card,
          width: 320
        }}
      >
        {/* LANGUAGE TOGGLE */}
        <div
          style={{
            display: "flex",
            justifyContent:
              "flex-end",
            marginBottom: 10
          }}
        >
          <button
            type="button"
            style={btnSecondary}
            onClick={() =>
              changeLang(
                lang === "en"
                  ? "es"
                  : "en"
              )
            }
          >
            {lang === "en"
              ? "ES"
              : "EN"}
          </button>
        </div>

        <h2
          style={{
            marginBottom: 16
          }}
        >
          {t("login")}
        </h2>

        <label>
          {t("email")}
        </label>

        <input
          style={{
            ...input,
            width: "100%",
            marginBottom: 12
          }}
          type="text"
          placeholder={
            t("email")
          }
          value={email}
          onChange={event =>
            setEmail(
              event.target.value
            )
          }
          autoComplete="username"
          required
        />

        <label>
          {t("password")}
        </label>

        <input
          style={{
            ...input,
            width: "100%",
            marginBottom: 16
          }}
          type="password"
          placeholder={
            t("password")
          }
          value={password}
          onChange={event =>
            setPassword(
              event.target.value
            )
          }
          autoComplete="current-password"
          required
        />

        <button
          type="submit"
          style={{
            ...btnPrimary,
            width: "100%",
            marginBottom: 10,
            opacity:
              loading
                ? 0.65
                : 1,
            cursor:
              loading
                ? "not-allowed"
                : "pointer"
          }}
          disabled={
            loading
          }
        >
          {loading
            ? t("loading") ||
              "Loading..."
            : t("login")}
        </button>

        <button
          type="button"
          style={{
            ...btnSecondary,
            width: "100%"
          }}
          onClick={
            switchToSignup
          }
          disabled={
            loading
          }
        >
          {t(
            "start_free_trial"
          )}
        </button>
      </form>
    </div>
  );
}
