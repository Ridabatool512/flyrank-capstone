import { useMemo, useState } from "react";

function App() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [theme, setTheme] = useState("Light");

  const [touched, setTouched] = useState({ fullName: false, email: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const emailRegex = useMemo(
    () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    []
  );

  const errors = useMemo(() => {
    const next = { fullName: "", email: "" };

    if (!fullName.trim()) next.fullName = "Full name is required.";

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      next.email = "Email address is required.";
    } else if (!emailRegex.test(trimmedEmail)) {
      next.email = "Please enter a valid email address.";
    }

    return next;
  }, [email, emailRegex, fullName]);

  const isValid = !errors.fullName && !errors.email;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage("");

    // Guard in case Save is enabled due to race conditions.
    if (!isValid) {
      setTouched({ fullName: true, email: true });
      return;
    }

    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      // Simulate a successful submission workflow.
      // (In a real app, you'd send these values to a backend.)
      await new Promise((r) => setTimeout(r, 400));
      setSuccessMessage("Settings saved successfully.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const fullNameErrorId = "fullName-error";
  const emailErrorId = "email-error";

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h1>Settings</h1>

      <form onSubmit={handleSubmit} noValidate>
        <fieldset style={{ border: "none", padding: 0, margin: 0 }}>
          <legend style={{ fontSize: "20px", fontWeight: 600, marginBottom: 12 }}>
            Account preferences
          </legend>

          <div style={{ marginBottom: 16 }}>
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
              aria-invalid={touched.fullName && !!errors.fullName}
              aria-describedby={
                touched.fullName && errors.fullName ? fullNameErrorId : undefined
              }
              style={{ width: "100%", boxSizing: "border-box" }}
            />
            {touched.fullName && errors.fullName ? (
              <div
                id={fullNameErrorId}
                style={{ color: "#b42318", marginTop: 6 }}
                role="alert"
              >
                {errors.fullName}
              </div>
            ) : null}
          </div>

          <div style={{ marginBottom: 16 }}>
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
              aria-invalid={touched.email && !!errors.email}
              aria-describedby={
                touched.email && errors.email ? emailErrorId : undefined
              }
              style={{ width: "100%", boxSizing: "border-box" }}
            />
            {touched.email && errors.email ? (
              <div
                id={emailErrorId}
                style={{ color: "#b42318", marginTop: 6 }}
                role="alert"
              >
                {errors.email}
              </div>
            ) : null}
          </div>

          <div style={{ marginBottom: 16 }}>
            <label htmlFor="theme">Theme</label>
            <select
              id="theme"
              name="theme"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              style={{ width: "100%", boxSizing: "border-box" }}
            >
              <option value="Light">Light</option>
              <option value="Dark">Dark</option>
            </select>
          </div>

          <button type="submit" disabled={!isValid || isSubmitting}>
            {isSubmitting ? "Saving..." : "Save"}
          </button>

          {successMessage ? (
            <div role="status" style={{ marginTop: 12, color: "#0f766e" }}>
              {successMessage}
            </div>
          ) : null}
        </fieldset>
      </form>
    </div>
  );
}

export default App;

