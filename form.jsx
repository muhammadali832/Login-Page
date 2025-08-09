import React, { useState, useEffect } from "react";

export default function LoginForm() {
  const [page, setPage] = useState("login");

  return page === "home" ? (
    <HomePage onLogout={() => setPage("login")} />
  ) : (
    <LoginPage onGoHome={() => setPage("home")} />
  );
}

function HomePage({ onLogout }) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 flex flex-col items-center justify-center text-white p-6">
      <h1 className="text-6xl font-extrabold mb-8 drop-shadow-lg animate-bounce">
        Welcome Home!
      </h1>
      <button
        onClick={onLogout}
        className="mt-4 px-8 py-3 bg-white text-indigo-900 font-semibold rounded-full shadow-lg hover:bg-indigo-100 transition-all duration-300 hover:scale-105"
      >
        Logout
      </button>
    </div>
  );
}

function LoginPage({ onGoHome }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    if (message.text) {
      setShowMessage(true);
      const timer = setTimeout(() => setShowMessage(false), 3500);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setMessage({ type: "", text: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { firstName, lastName, email, password } = form;

    if (!firstName || !lastName || !email || !password) {
      return setMessage({ type: "error", text: "Please fill in all fields." });
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      return setMessage({
        type: "error",
        text: "Please enter a valid email address.",
      });
    }

    setIsSubmitting(true);
    setMessage({
      type: "success",
      text: `🎉 Welcome, ${firstName} ${lastName}!`,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      onGoHome();
    }, 1800);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-tr from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl mx-auto relative z-10 flex flex-col items-center">
        <h1 className="text-5xl sm:text-6xl font-extrabold mb-12 text-white select-none drop-shadow-xl text-center">
          Login
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-black bg-opacity-70 backdrop-blur-lg p-6 sm:p-10 rounded-3xl shadow-2xl border border-indigo-500/30 w-full"
        >
          <div className="space-y-6 w-full">
            <InputField
              label="First Name"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
            />
            <InputField
              label="Last Name"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
            />
            <InputField
              label="Email Address"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
            />
            <InputField
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="text-pink-400 hover:text-pink-300"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              }
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`mt-8 w-full bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white font-bold py-4 rounded-full shadow-lg transition-all duration-500 overflow-hidden relative group ${
              isSubmitting
                ? "opacity-70 cursor-not-allowed"
                : "hover:shadow-xl hover:scale-[1.02]"
            }`}
          >
            <span
              className={`relative z-10 inline-flex items-center justify-center gap-2 ${
                isSubmitting ? "opacity-0" : "opacity-100"
              }`}
            >
              Sign Up
              <svg
                className="w-5 h-5 transition-all duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </span>
            {isSubmitting && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </button>

          <div
            className={`mt-6 min-h-[2rem] text-center text-lg font-medium select-none transition-all duration-500 ${
              showMessage
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-2"
            }`}
            aria-live="polite"
          >
            {message.type === "error" && (
              <p className="text-red-400 flex items-center justify-center gap-2 animate-shake">
                <WarningIcon /> {message.text}
              </p>
            )}
            {message.type === "success" && (
              <p className="text-green-400 flex items-center justify-center gap-2 animate-bounceIn">
                <CheckIcon /> {message.text}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

function InputField({
  label,
  name,
  value,
  onChange,
  type = "text",
  rightElement,
}) {
  return (
    <div className="relative group w-full">
      <label
        htmlFor={name}
        className="block mb-2 text-indigo-300 font-medium transition-all duration-300 group-focus-within:text-pink-400"
      >
        {label}
      </label>
      <div className="flex items-center bg-indigo-900/60 rounded-xl border border-indigo-700/50 focus-within:ring-2 focus-within:ring-pink-500">
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          className="flex-1 px-5 py-3 rounded-xl bg-transparent text-white focus:outline-none"
          autoComplete="off"
        />
        {rightElement && <div className="px-3">{rightElement}</div>}
      </div>
    </div>
  );
}

function WarningIcon() {
  return (
    <svg
      className="w-6 h-6 text-red-400 animate-pulse"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 9v2m0 4h.01M5.07 19a9 9 0 1013.86 0L12 4 5.07 19z"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      className="w-6 h-6 text-green-400"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
