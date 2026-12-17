import { useEffect, useRef, useState } from "react";

const GSI_SRC = "https://accounts.google.com/gsi/client";
const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

// Load the Google Identity Services script once, no matter how many buttons
// are on the page, and hand every caller the same promise.
let gsiPromise = null;
const loadGsi = () => {
  if (gsiPromise) return gsiPromise;

  gsiPromise = new Promise((resolve, reject) => {
    if (window.google?.accounts?.id) {
      resolve(window.google);
      return;
    }

    const existing = document.querySelector(`script[src="${GSI_SRC}"]`);
    const script = existing || document.createElement("script");

    script.addEventListener("load", () => resolve(window.google));
    script.addEventListener("error", () => reject(new Error("Failed to load Google sign-in.")));

    if (!existing) {
      script.src = GSI_SRC;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
  });

  return gsiPromise;
};

/**
 * Renders Google's official "Sign in with Google" button.
 *
 * Google hands back a signed ID token (the `credential`); we forward it to
 * `onCredential` which posts it to /api/auth/google for server-side
 * verification. The browser never decides who the user is.
 *
 * @param {(credential: string) => Promise<void>} onCredential
 * @param {(message: string) => void} onError
 * @param {string} [text] - "signin_with" | "signup_with" | "continue_with"
 */
const GoogleSignInButton = ({ onCredential, onError, text = "signin_with", disabled = false }) => {
  const containerRef = useRef(null);
  const callbackRef = useRef(onCredential);
  const [status, setStatus] = useState(CLIENT_ID ? "loading" : "unconfigured");

  // Keep the latest callback without re-initialising the Google button.
  useEffect(() => {
    callbackRef.current = onCredential;
  }, [onCredential]);

  useEffect(() => {
    if (!CLIENT_ID) return undefined;

    let cancelled = false;

    loadGsi()
      .then((google) => {
        if (cancelled || !containerRef.current) return;

        google.accounts.id.initialize({
          client_id: CLIENT_ID,
          callback: async (response) => {
            try {
              await callbackRef.current(response.credential);
            } catch (err) {
              if (onError) {
                onError(err?.response?.data?.message || "Google sign-in failed. Please try again.");
              }
            }
          },
        });

        google.accounts.id.renderButton(containerRef.current, {
          type: "standard",
          theme: "outline",
          size: "large",
          shape: "pill",
          text,
          logo_alignment: "center",
          width: containerRef.current.offsetWidth || 360,
        });

        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [text, onError]);

  if (status === "unconfigured") {
    // Deliberately visible during setup so a missing env var isn't silent.
    return (
      <p style={{ fontSize: "0.8rem", color: "var(--slate-600)", textAlign: "center" }}>
        Google sign-in is not configured (set <code>VITE_GOOGLE_CLIENT_ID</code>).
      </p>
    );
  }

  return (
    <div style={{ opacity: disabled ? 0.5 : 1, pointerEvents: disabled ? "none" : "auto" }}>
      <div ref={containerRef} style={{ display: "flex", justifyContent: "center", minHeight: "44px" }} />
      {status === "loading" && (
        <p style={{ fontSize: "0.8rem", color: "var(--slate-600)", textAlign: "center" }}>
          Loading Google sign-in…
        </p>
      )}
      {status === "error" && (
        <p style={{ fontSize: "0.8rem", color: "#c62828", textAlign: "center" }}>
          Google sign-in is unavailable right now.
        </p>
      )}
    </div>
  );
};

/** Small "or" divider used between the password form and the Google button. */
export const AuthDivider = ({ label = "or" }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "22px 0 18px" }}>
    <span style={{ flex: 1, height: "1px", background: "var(--slate-300)" }} />
    <span style={{ fontSize: "0.78rem", color: "var(--slate-600)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
      {label}
    </span>
    <span style={{ flex: 1, height: "1px", background: "var(--slate-300)" }} />
  </div>
);

export default GoogleSignInButton;
