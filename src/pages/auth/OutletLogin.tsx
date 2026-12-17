import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock, LogIn, Store } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { useTheme } from "@/contexts/ThemeContext";
import logo from "@/assets/logo1.svg";
import LocalizedText from "@/components/ui/LocalizedText";
import { translateText } from "@/contexts/LanguageContext";
import LanguageSelector from "@/components/ui/LanguageSelector";

/**
 * An active staff member authenticates with Auth and RLS derives their outlet.
 * This works on a new browser without exposing a merchant-wide secret.
 */
export default function OutletLogin() {
  // Custom context hooks for authentication, UI feedback, and theme toggling
  const { loginStaff, logoutOutlet } = useAuth();
  const { success, error: showError } = useToast();
  const { theme, toggleTheme } = useTheme();

  // Router hook to handle navigation post-login
  const navigate = useNavigate();

  // Local state for credentials and form submission loading indicator
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  /**
   * Validates form inputs, authenticates staff user, displays feedback,
   * and navigates to the staff dashboard upon success.
   */
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    // Prevent submission if required fields are missing
    if (!email.trim() || !password) {
      showError("Enter your staff email and password.");
      return;
    }

    setLoading(true);

    try {
      // Normalize email address and initiate staff authentication
      await loginStaff(email.trim().toLowerCase(), password);

      // Notify user and redirect to assigned outlet dashboard
      success("Signed in to your assigned outlet.");
      navigate("/outlet/dashboard", { replace: true });
    } catch (error: any) {
      await logoutOutlet();
      // Display failure message and reset password field for security
      showError(error?.message || "Unable to sign in to this outlet.");
      setPassword("");
    } finally {
      // Ensure loading state terminates regardless of outcome
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-pos-bg flex flex-col justify-between p-4 sm:p-6">
      {/* App Header: Branding logo and Theme Toggle toggle */}
      <div className="flex w-full justify-between items-center">
        <div className="flex items-center gap-2">
          {/* <Store className="text-blue-500" size={24} />
          <span className="font-bold text-pos-text text-lg">
            Kasih POS Terminal
          </span> */}
          <img src={logo} alt={translateText("logo")} className="h-50 w-100" />
        </div>
        <div className="flex items-center gap-2">
          <LanguageSelector />
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-pos-border bg-pos-card px-3 py-1.5 text-xs text-pos-muted hover:text-pos-text"
          >
            {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </div>

      {/* Main Container: Login Card */}
      <main className="w-full max-w-md mx-auto py-8">
        <div className="bg-pos-card border border-pos-border rounded-2xl p-6 shadow-xl">
          {/* Card Title & Header Graphic */}
          <div className="text-center mb-7">
            <div className="w-14 h-14 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mx-auto mb-3">
              {/* <Smartphone size={28} className="text-blue-400" /> */}
              <Store className="text-blue-500" size={30} />
            </div>
            <h1 className="text-xl font-bold text-pos-text"><LocalizedText source={"Staff terminal sign in"} /></h1>
            <p className="text-xs text-pos-muted mt-2"><LocalizedText source={"Sign in with the account assigned to this outlet. Your outlet and permissions are loaded securely."} /></p>
          </div>

          {/* Authentication Credentials Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <Input
              label={translateText("Staff email")}
              type="email"
              autoComplete="username"
              placeholder={translateText("cashier@business.com")}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            {/* Password Field */}
            <Input
              label={translateText("Staff password")}
              type="password"
              autoComplete="current-password"
              placeholder={translateText("Your staff password")}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            {/* Submit Action */}
            <Button
              type="submit"
              className="w-full"
              size="lg"
              loading={loading}
              icon={<LogIn size={18} />}
            ><LocalizedText source={"Sign in to POS"} /></Button>
          </form>
        </div>

        {/* Secondary Navigation: Route to Merchant Admin Login */}
        <div className="mt-6 text-center">
          <Link
            to="/login"
            className="text-xs text-blue-600  hover:text-blue-400 inline-flex items-center gap-1.5"
          >
            <Lock size={12} className="text-blue-600" /><LocalizedText source={"Merchant Admin Login"} /></Link>
        </div>
      </main>

      {/* Footer copyright notice */}
      <p className="text-center text-[11px] text-pos-muted"><LocalizedText source={"PT Tech Solusions Group © 2026"} /></p>
    </div>
  );
}
