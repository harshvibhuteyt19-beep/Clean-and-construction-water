import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  Smartphone,
  Truck,
  Waypoints,
} from 'lucide-react';
import { DEFAULT_ACCOUNTS } from '../data/portalData';

const ROLE_CARDS = [
  { id: 'society', label: 'Society' },
  { id: 'transporter', label: 'Transporter' },
  { id: 'bulk_generator', label: 'Bulk generator' },
];

export function LoginPage({
  initialRole = 'society',
  onLoginSuccess,
  onOpenRegistration,
  onBack,
}) {
  const [role, setRole] = useState(initialRole);
  const [authTab, setAuthTab] = useState('password'); // 'password' | 'otp'
  const [emailOrId, setEmailOrId] = useState(DEFAULT_ACCOUNTS[initialRole].email);
  const [password, setPassword] = useState('TraceWater@2026');
  const [showPassword, setShowPassword] = useState(false);

  // Phone OTP state
  const [phone, setPhone] = useState(DEFAULT_ACCOUNTS[initialRole].phone);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [helperMsg, setHelperMsg] = useState('');

  const handleSelectRole = (nextRole) => {
    setRole(nextRole);
    setEmailOrId(DEFAULT_ACCOUNTS[nextRole].email);
    setPhone(DEFAULT_ACCOUNTS[nextRole].phone);
    setHelperMsg('');
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    const baseAccount = DEFAULT_ACCOUNTS[role];
    const enteredName =
      emailOrId && emailOrId !== baseAccount.email
        ? emailOrId.split('@')[0]
        : baseAccount.name;
    onLoginSuccess({
      ...baseAccount,
      name: enteredName,
      email: emailOrId || baseAccount.email,
    });
  };

  const handleSendOtp = () => {
    setOtpSent(true);
    setOtpCode('123456');
    setHelperMsg(`6-digit OTP sent to ${phone} (Demo OTP: 123456).`);
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    const baseAccount = DEFAULT_ACCOUNTS[role];
    onLoginSuccess({
      ...baseAccount,
      phone: phone || baseAccount.phone,
    });
  };

  return (
    <div
      className="min-h-screen w-full text-white flex items-center justify-center p-4 sm:p-8 lg:p-12 relative overflow-hidden"
      style={{
        backgroundColor: '#071F28',
        backgroundImage: `
          radial-gradient(circle at 20% 20%, rgba(27, 152, 184, 0.22) 0%, transparent 45%),
          radial-gradient(circle at 80% 80%, rgba(13, 44, 55, 0.65) 0%, transparent 55%),
          url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M19 15v8M15 19h8' stroke='rgba(255,255,255,0.06)' stroke-width='1.2' fill='none'/%3E%3C/svg%3E")
        `,
      }}
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        {/* Left Showcase Panel */}
        <div className="lg:col-span-7 space-y-7">
          {/* Top Brand Identity */}
          <div className="flex items-center gap-3.5">
            <div className="w-13 h-13 rounded-full bg-white flex items-center justify-center p-2 shadow-lg shrink-0">
              <img
                src="/images/tw-mark.png"
                alt="TraceWater"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="text-lg font-extrabold tracking-tight leading-none">
                Trace<span className="text-[#35B8D4]">Water</span>
              </div>
              <div className="text-xs text-[#A2BCC4] mt-1">
                Verified Bulk Water &amp; Tanker Tracking System
              </div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#7D9AA4] mt-0.5">
                MUMBAI &bull; THANE &bull; MMR GRID
              </div>
            </div>
          </div>

          {/* Secure Access Tag + Headline */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#4BC3DC]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Secure Access</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight text-white">
              TraceWater Operations Portal
            </h1>

            <p className="text-sm sm:text-base text-[#B5CCD3] max-w-xl leading-relaxed">
              Sign in to your workspace — manage water collection requests, Razorpay escrow
              payments, VTMS tanker transport, and NABL lab documents in one place.
            </p>
          </div>

          {/* 4 Checkmark Bullet Features */}
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#D1E3E8]">
            {[
              'Role-based Dashboards (Society, Transporter, Bulk Generator)',
              'Full chain-of-custody audit trail',
              'VTMS GPS-traced, segregated tanker fleets',
              'Secured & 5-minute Razorpay escrow workflow',
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#4BC3DC] shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {/* 3 Glassmorphic Highlight Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 max-w-xl">
            <div className="rounded-xl bg-white/6 border border-white/12 p-4 backdrop-blur-xs space-y-1.5">
              <ShieldCheck className="w-4 h-4 text-[#4BC3DC]" />
              <div className="text-xs font-extrabold text-white">Role-secured</div>
              <div className="text-[11px] text-[#9AB3BC]">Society, Fleet &amp; Source</div>
            </div>

            <div className="rounded-xl bg-white/6 border border-white/12 p-4 backdrop-blur-xs space-y-1.5">
              <Waypoints className="w-4 h-4 text-[#4BC3DC]" />
              <div className="text-xs font-extrabold text-white">Traceable</div>
              <div className="text-[11px] text-[#9AB3BC]">Full audit trail</div>
            </div>

            <div className="rounded-xl bg-white/6 border border-white/12 p-4 backdrop-blur-xs space-y-1.5">
              <Truck className="w-4 h-4 text-[#4BC3DC]" />
              <div className="text-xs font-extrabold text-white">GPS-traced</div>
              <div className="text-[11px] text-[#9AB3BC]">Live VTMS fleet view</div>
            </div>
          </div>
        </div>

        {/* Right Elevated White Sign-In Card */}
        <div className="lg:col-span-5">
          <div className="bg-white text-[#0D2C37] rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.35)] p-6 sm:p-8 space-y-5">
            {/* Back Pill Button */}
            <div>
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE7E8] hover:border-[#0D2C37] px-3.5 py-1.5 text-xs font-bold text-[#0D2C37] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            </div>

            {/* Sign in Title */}
            <div>
              <h2 className="text-2xl font-extrabold text-[#0D2C37]">Sign in</h2>
              <p className="text-xs text-[#526D76] mt-1">
                Access your TraceWater procurement &amp; dispatch workspace.
              </p>
            </div>

            {/* Role Selector */}
            <div className="grid grid-cols-3 gap-1.5">
              {ROLE_CARDS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleSelectRole(r.id)}
                  className={`py-2 px-2 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                    role === r.id
                      ? 'bg-[#0D2C37] text-white border-[#0D2C37]'
                      : 'bg-[#F7FAFA] text-[#526D76] border-[#DCE7E8] hover:text-[#0D2C37]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            {/* Segmented Tab Switcher: Login ID & password | Phone OTP */}
            <div className="grid grid-cols-2 rounded-xl bg-[#F2F6F7] p-1 border border-[#E2ECEE]">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('password');
                  setHelperMsg('');
                }}
                className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  authTab === 'password'
                    ? 'bg-white text-[#0D2C37] shadow-xs'
                    : 'text-[#526D76] hover:text-[#0D2C37]'
                }`}
              >
                Login ID &amp; password
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('otp');
                  setHelperMsg('');
                }}
                className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  authTab === 'otp'
                    ? 'bg-white text-[#0D2C37] shadow-xs'
                    : 'text-[#526D76] hover:text-[#0D2C37]'
                }`}
              >
                Phone OTP
              </button>
            </div>

            {helperMsg && (
              <div className="rounded-xl bg-[#E8F0F1] px-3.5 py-2 text-[11px] font-semibold text-[#0D2C37]">
                {helperMsg}
              </div>
            )}

            {/* Tab 1: Login ID & Password */}
            {authTab === 'password' ? (
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="login-email-input"
                    className="block text-xs font-bold text-[#0D2C37] mb-1.5"
                  >
                    Email / TraceWater login ID
                  </label>
                  <input
                    id="login-email-input"
                    required
                    type="text"
                    value={emailOrId}
                    onChange={(e) => setEmailOrId(e.target.value)}
                    placeholder="admin@society.in"
                    className="w-full rounded-xl bg-[#EEF3FA] border border-[#D8E2EE] px-3.5 py-2.5 text-sm font-medium text-[#0D2C37] focus:outline-none focus:border-[#0E87A5] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="login-password-input"
                    className="block text-xs font-bold text-[#0D2C37] mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="login-password-input"
                      required
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl bg-[#EEF3FA] border border-[#D8E2EE] pl-3.5 pr-10 py-2.5 text-sm font-medium text-[#0D2C37] focus:outline-none focus:border-[#0E87A5] focus:bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#526D76] hover:text-[#0D2C37] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#0D2C37] hover:bg-[#143E4D] text-white font-bold text-sm py-3 transition-colors cursor-pointer"
                >
                  Sign in
                </button>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() =>
                      setHelperMsg(
                        `Password reset link queued for ${emailOrId}. Or use Phone OTP tab.`
                      )
                    }
                    className="text-xs font-semibold text-[#0E87A5] hover:underline cursor-pointer"
                  >
                    Forgot your password?
                  </button>
                </div>
              </form>
            ) : (
              /* Tab 2: Phone OTP */
              <form onSubmit={handleOtpSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="login-phone-input"
                    className="block text-xs font-bold text-[#0D2C37] mb-1.5"
                  >
                    Registered Mobile Number
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="login-phone-input"
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="flex-1 rounded-xl bg-[#EEF3FA] border border-[#D8E2EE] px-3.5 py-2.5 text-sm font-medium text-[#0D2C37] focus:outline-none focus:border-[#0E87A5]"
                    />
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="rounded-xl border border-[#0D2C37] px-3.5 py-2 text-xs font-bold text-[#0D2C37] hover:bg-[#F7FAFA] shrink-0 cursor-pointer"
                    >
                      {otpSent ? 'Resend' : 'Send OTP'}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="login-otp-input"
                    className="block text-xs font-bold text-[#0D2C37] mb-1.5"
                  >
                    6-Digit OTP
                  </label>
                  <div className="relative">
                    <Smartphone className="w-4 h-4 text-[#6C848D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="login-otp-input"
                      required
                      type="text"
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="Enter OTP (click Send OTP)"
                      className="w-full rounded-xl bg-[#EEF3FA] border border-[#D8E2EE] pl-10 pr-3.5 py-2.5 text-sm font-mono font-bold text-[#0D2C37] focus:outline-none focus:border-[#0E87A5]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#0D2C37] hover:bg-[#143E4D] text-white font-bold text-sm py-3 transition-colors cursor-pointer"
                >
                  Verify OTP &amp; Sign in
                </button>
              </form>
            )}

            {/* Footer inside White Sign-In Card */}
            <div className="pt-4 border-t border-[#E6EFEF] text-center space-y-2 text-[11px] text-[#6C848D]">
              <div className="inline-flex items-center gap-1.5">
                <Lock className="w-3 h-3" />
                <span>Secure access &middot; TraceWater MMR Grid</span>
              </div>
              <div>
                New on TraceWater?{' '}
                <button
                  type="button"
                  onClick={() => onOpenRegistration(role)}
                  className="font-bold text-[#0E87A5] hover:underline cursor-pointer"
                >
                  Register here
                </button>
              </div>
              <div className="pt-1 flex items-center justify-center gap-1.5 text-[11px] text-[#7A949D]">
                <span>Powered By</span>
                <img src="/images/tw-mark.png" alt="" className="h-3.5 w-auto" />
                <span className="font-bold text-[#0D2C37]">TraceWater</span>
                <span>&middot; Mumbai &amp; Thane</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
