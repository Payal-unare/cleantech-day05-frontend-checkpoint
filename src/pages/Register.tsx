
import { useState, type FormEvent } from 'react'
import {
  Leaf,
  User,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
} from 'lucide-react'
import { registerUser } from '../services/api'

interface RegisterProps {
  onRegister: (
    token: string,
    user: {
      id: string
      name: string
      email: string
      role: string
      status: string
    }
  ) => void
  onSwitchToLogin: () => void
}

function Register({ onRegister, onSwitchToLogin }: RegisterProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.')
      return
    }

    setLoading(true)

    try {
      const response = await registerUser(
        name.trim(),
        email.trim(),
        password
      )

      if (!response.success) {
        throw new Error(response.message || 'Registration failed.')
      }

      onRegister(response.token, response.user)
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
    <main className="grid min-h-screen bg-[#F3F6F0] lg:h-screen lg:min-h-0 lg:grid-cols-2 lg:overflow-hidden">

      {/* LEFT BRANDING SECTION */}
      <section className="relative hidden h-full flex-col justify-between overflow-hidden bg-[#061F19] p-10 text-white xl:p-14 lg:flex">

        <div className="absolute -right-24 top-1/4 h-[480px] w-[480px] rounded-full border border-[#318F78]/30" />
        <div className="absolute -right-12 top-[30%] h-[360px] w-[360px] rounded-full border border-[#318F78]/30" />

        <div className="relative z-10 flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#075B43]">
            <Leaf size={30} />
          </div>

          <div>
            <h1 className="text-2xl font-bold">CleanTech</h1>
            <p className="mt-1 text-sm text-[#B8D7CA]">
              Sustainable Technology Management
            </p>
          </div>
        </div>

        <div className="relative z-10 max-w-xl">
          <span className="inline-block rounded-full border border-[#318F78] px-5 py-2 text-xs font-bold tracking-widest text-[#B8D7CA]">
            JOIN OUR WORKSPACE
          </span>

          <h2 className="mt-8 text-5xl font-bold leading-tight xl:text-6xl">
            Start making
            <span className="mt-2 block text-[#73BFA4]">
              an impact.
            </span>
          </h2>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#D2E5DC] xl:text-lg">
            Create your CleanTech account and become part of a smarter,
            more sustainable management workspace.
          </p>
        </div>

        <p className="relative z-10 text-sm text-[#73BFA4]">
          © 2026 CleanTech. All rights reserved.
        </p>
      </section>

      {/* RIGHT REGISTRATION SECTION */}
      <section className="flex min-h-screen items-center justify-center px-5 py-8 sm:px-8 lg:h-full lg:min-h-0 lg:overflow-y-auto lg:px-8 lg:py-5 xl:px-12">

        <div className="w-full max-w-[470px] rounded-2xl border border-[#DCE5DC] bg-white p-6 shadow-xl shadow-[#142C23]/5 sm:p-8 xl:p-9">

          {/* MOBILE BRANDING */}
          <div className="mb-6 flex items-center gap-3 lg:hidden">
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

          {/* FORM HEADING */}
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-[#318F78]">
              GET STARTED
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#142C23] sm:text-3xl">
              Create your account
            </h2>

            <p className="mt-2 text-sm text-[#53685D]">
              Enter your details to join the CleanTech workspace.
            </p>
          </div>

          {/* REGISTRATION FORM */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">

            {/* FULL NAME */}
            <div>
              <label
                htmlFor="register-name"
                className="mb-1.5 block text-sm font-semibold text-[#142C23]"
              >
                Full Name
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#DCE5DC] bg-[#FAFCF9] px-4 py-3 transition focus-within:border-[#318F78] focus-within:bg-white">
                <User size={18} className="shrink-0 text-[#78968A]" />

                <input
                  id="register-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  disabled={loading}
                  autoComplete="name"
                  className="w-full bg-transparent text-sm text-[#142C23] outline-none placeholder:text-[#9AAA9F]"
                />
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label
                htmlFor="register-email"
                className="mb-1.5 block text-sm font-semibold text-[#142C23]"
              >
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#DCE5DC] bg-[#FAFCF9] px-4 py-3 transition focus-within:border-[#318F78] focus-within:bg-white">
                <Mail size={18} className="shrink-0 text-[#78968A]" />

                <input
                  id="register-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  disabled={loading}
                  autoComplete="email"
                  className="w-full bg-transparent text-sm text-[#142C23] outline-none placeholder:text-[#9AAA9F]"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label
                htmlFor="register-password"
                className="mb-1.5 block text-sm font-semibold text-[#142C23]"
              >
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#DCE5DC] bg-[#FAFCF9] px-4 py-3 transition focus-within:border-[#318F78] focus-within:bg-white">
                <LockKeyhole size={18} className="shrink-0 text-[#78968A]" />

                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  required
                  minLength={6}
                  disabled={loading}
                  autoComplete="new-password"
                  className="w-full bg-transparent text-sm text-[#142C23] outline-none placeholder:text-[#9AAA9F]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="shrink-0 text-[#78968A] transition hover:text-[#075B43]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label
                htmlFor="register-confirm-password"
                className="mb-1.5 block text-sm font-semibold text-[#142C23]"
              >
                Confirm Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#DCE5DC] bg-[#FAFCF9] px-4 py-3 transition focus-within:border-[#318F78] focus-within:bg-white">
                <LockKeyhole size={18} className="shrink-0 text-[#78968A]" />

                <input
                  id="register-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  required
                  disabled={loading}
                  autoComplete="new-password"
                  className="w-full bg-transparent text-sm text-[#142C23] outline-none placeholder:text-[#9AAA9F]"
                />
              </div>
            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#075B43] py-3.5 text-sm font-semibold text-white shadow-md shadow-[#075B43]/10 transition hover:bg-[#064B38] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
              {!loading && <ArrowRight size={19} />}
            </button>
          </form>

          {/* LOGIN LINK */}
          <p className="mt-5 text-center text-sm text-[#53685D]">
            Already have an account?{' '}
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="font-bold text-[#075B43] hover:underline"
            >
              Sign In
            </button>
          </p>

          <div className="mt-5 border-t border-[#E8EEE8] pt-4">
            <p className="text-center text-xs text-[#78968A]">
              <LockKeyhole size={12} className="mr-1 inline" />
              Secure access to your CleanTech workspace.
            </p>
          </div>

        </div>
      </section>
    </main>
  )
}

export default Register
