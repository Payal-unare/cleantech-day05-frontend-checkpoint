
import { useState, type FormEvent } from 'react'
import {
  Leaf,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'
import { loginUser } from '../services/api'

interface LoginProps {
  onLogin: (
    token: string,
    user: {
      id: string
      name: string
      email: string
      role: string
      status: string
    },
    rememberMe: boolean
  ) => void
  onSwitchToRegister: () => void
}

function Login({ onLogin, onSwitchToRegister }: LoginProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await loginUser(email.trim(), password)

      if (!response.success) {
        throw new Error(response.message || 'Login failed.')
      }

      onLogin(response.token, response.user, rememberMe)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to the server. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="grid min-h-screen grid-cols-1 bg-[#F3F6F0] lg:h-screen lg:min-h-0 lg:grid-cols-2 lg:overflow-hidden">
      {/* LEFT BRANDING SECTION */}
      <section className="relative hidden h-full flex-col justify-between overflow-hidden bg-[#061F19] p-10 text-white lg:flex xl:p-14">
        <div className="pointer-events-none absolute -right-28 top-[28%] h-[450px] w-[450px] rounded-full border border-[#315C4D]/70" />
        <div className="pointer-events-none absolute -right-16 top-[37%] h-[340px] w-[340px] rounded-full border border-[#315C4D]/70" />

        <div className="relative z-10 flex items-center gap-4">
          <div className="rounded-2xl bg-[#075B43] p-3.5">
            <Leaf size={29} strokeWidth={2} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              CleanTech
            </h1>
            <p className="mt-1 text-sm text-[#B7D6C8]">
              Sustainable Technology Management
            </p>
          </div>
        </div>

        <div className="relative z-10 max-w-xl">
          <span className="inline-flex rounded-full border border-[#43846D] px-5 py-2 text-xs font-bold tracking-widest text-[#B7D6C8]">
            ADMIN WORKSPACE
          </span>

          <h2 className="mt-8 text-5xl leading-tight font-extrabold tracking-tight xl:text-[54px]">
            Manage better.
            <span className="mt-2 block text-[#70B99D]">
              Grow sustainably.
            </span>
          </h2>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#C0D9CE] xl:text-lg">
            Welcome to your CleanTech administration workspace.
            Monitor performance, manage projects and keep everything
            organized from one place.
          </p>

          <div className="mt-8 flex items-center gap-3 text-sm font-medium text-[#C0D9CE]">
            <ShieldCheck size={22} className="shrink-0 text-[#A7D2BD]" />
            <span>Centralized administration workspace</span>
          </div>
        </div>

        <p className="relative z-10 text-xs text-[#789F8D]">
          © {new Date().getFullYear()} CleanTech. All rights reserved.
        </p>
      </section>

      {/* RIGHT LOGIN SECTION */}
      <section className="flex min-h-screen items-center justify-center px-5 py-8 sm:px-8 lg:h-full lg:min-h-0 lg:overflow-y-auto lg:px-8 lg:py-5 xl:px-12">
        <div className="w-full max-w-[470px] rounded-2xl border border-[#DCE5DC] bg-white p-6 shadow-xl shadow-[#142C23]/5 sm:p-8 xl:p-9">
          {/* MOBILE BRANDING */}
          <div className="mb-7 flex items-center gap-3 lg:hidden">
            <div className="rounded-xl bg-[#075B43] p-3 text-white">
              <Leaf size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#142C23]">
                CleanTech
              </h1>
              <p className="text-xs text-[#53685D]">
                Sustainable Technology Management
              </p>
            </div>
          </div>

          {/* HEADING */}
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-[#318F78]">
              WELCOME BACK
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#142C23] sm:text-3xl">
              Sign in to your account
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#53685D]">
              Enter your credentials to access your CleanTech dashboard.
            </p>
          </div>

          {/* LOGIN FORM */}
          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            {/* EMAIL */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-[#142C23]"
              >
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#DCE5DC] bg-[#FAFCF9] px-4 py-3.5 transition focus-within:border-[#318F78] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#318F78]/10">
                <Mail size={19} className="shrink-0 text-[#78988A]" />

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    setError('')
                  }}
                  placeholder="Enter your email"
                  autoComplete="username"
                  required
                  disabled={loading}
                  className="w-full bg-transparent text-sm text-[#142C23] outline-none placeholder:text-[#9AA99F] disabled:opacity-60"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-[#142C23]"
              >
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#DCE5DC] bg-[#FAFCF9] px-4 py-3.5 transition focus-within:border-[#318F78] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#318F78]/10">
                <LockKeyhole size={19} className="shrink-0 text-[#78988A]" />

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value)
                    setError('')
                  }}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  disabled={loading}
                  className="w-full bg-transparent text-sm text-[#142C23] outline-none placeholder:text-[#9AA99F] disabled:opacity-60"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  disabled={loading}
                  className="shrink-0 text-[#78988A] transition-colors hover:text-[#075B43]"
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* REMEMBER ME */}
            <div className="flex items-center gap-3">
              <input
                id="rememberMe"
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                disabled={loading}
                className="h-4 w-4 cursor-pointer accent-[#075B43]"
              />

              <label
                htmlFor="rememberMe"
                className="cursor-pointer text-sm text-[#53685D]"
              >
                Remember me
              </label>
            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
              >
                {error}
              </div>
            )}

            {/* SIGN IN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#075B43] py-3.5 text-sm font-semibold text-white shadow-md shadow-[#075B43]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#064B38] hover:shadow-lg active:translate-y-0 focus:outline-none focus:ring-4 focus:ring-[#318F78]/25 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span>{loading ? 'Signing In...' : 'Sign In'}</span>

              {!loading && (
                <ArrowRight
                  size={19}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              )}
            </button>
          </form>

          {/* CREATE ACCOUNT */}
          <p className="mt-6 text-center text-sm text-[#53685D]">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={onSwitchToRegister}
              className="font-bold text-[#075B43] transition-colors hover:text-[#318F78] hover:underline"
            >
              Create Account
            </button>
          </p>

          {/* SECURITY NOTE */}
          <div className="mt-5 border-t border-[#E8EEE8] pt-4">
            <p className="text-center text-xs text-[#819187]">
              <LockKeyhole size={12} className="mr-1 inline" />
              Secure access to your CleanTech administration workspace.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Login
