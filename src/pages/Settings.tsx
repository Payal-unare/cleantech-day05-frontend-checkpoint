
import { useState, type FormEvent } from 'react'
import {
  User,
  Bell,
  ShieldCheck,
  Save,
  CheckCircle2,
  LockKeyhole,
} from 'lucide-react'

function SettingsPage() {
  const [name, setName] = useState('Admin User')
  const [email, setEmail] = useState('admin@cleantech.com')
  const [role] = useState('Administrator')

  const [emailNotifications, setEmailNotifications] = useState(true)
  const [projectNotifications, setProjectNotifications] = useState(true)
  const [taskNotifications, setTaskNotifications] = useState(false)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [message, setMessage] = useState('')

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (newPassword && newPassword !== confirmPassword) {
      setMessage('New password and confirmation do not match.')
      return
    }

    if (newPassword && !currentPassword) {
      setMessage('Enter your current password before changing it.')
      return
    }

    if (newPassword && newPassword.length < 8) {
      setMessage('Your new password must contain at least 8 characters.')
      return
    }

    setMessage('Settings saved successfully.')

    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
  }

  const toggleClass =
    'h-5 w-5 cursor-pointer accent-[#075B43]'

  return (
    <form onSubmit={handleSave} className="space-y-7">

      {/* Profile Settings */}
      <section className="rounded-2xl border border-[#DCE5DC] bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-[#EAF3ED] p-3 text-[#075B43]">
            <User size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[#142C23]">Profile Settings</h2>
            <p className="mt-1 text-sm text-[#718078]">
              Manage your account information.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="adminName" className="mb-2 block text-sm font-semibold text-[#142C23]">
              Full Name
            </label>
            <input
              id="adminName"
              value={name}
              onChange={event => setName(event.target.value)}
              required
              className="h-12 w-full rounded-xl border border-[#DCE5DC] px-4 text-sm outline-none focus:border-[#318F78] focus:ring-2 focus:ring-[#318F78]/10"
            />
          </div>

          <div>
            <label htmlFor="adminEmail" className="mb-2 block text-sm font-semibold text-[#142C23]">
              Email Address
            </label>
            <input
              id="adminEmail"
              type="email"
              value={email}
              onChange={event => setEmail(event.target.value)}
              required
              className="h-12 w-full rounded-xl border border-[#DCE5DC] px-4 text-sm outline-none focus:border-[#318F78] focus:ring-2 focus:ring-[#318F78]/10"
            />
          </div>

          <div>
            <label htmlFor="adminRole" className="mb-2 block text-sm font-semibold text-[#142C23]">
              Account Role
            </label>
            <input
              id="adminRole"
              value={role}
              readOnly
              className="h-12 w-full cursor-not-allowed rounded-xl border border-[#DCE5DC] bg-[#F5F8F4] px-4 text-sm text-[#718078] outline-none"
            />
          </div>
        </div>
      </section>

      {/* Notification Settings */}
      <section className="rounded-2xl border border-[#DCE5DC] bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-[#EAF3ED] p-3 text-[#075B43]">
            <Bell size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[#142C23]">Notifications</h2>
            <p className="mt-1 text-sm text-[#718078]">
              Choose which notifications you want to receive.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#142C23]">
                Email Notifications
              </p>
              <p className="mt-1 text-xs text-[#718078]">
                Receive important updates through email.
              </p>
            </div>
            <input
              type="checkbox"
              checked={emailNotifications}
              onChange={event => setEmailNotifications(event.target.checked)}
              className={toggleClass}
            />
          </label>

          <div className="border-t border-[#EDF1ED]" />

          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#142C23]">
                Project Updates
              </p>
              <p className="mt-1 text-xs text-[#718078]">
                Get notified about project progress and changes.
              </p>
            </div>
            <input
              type="checkbox"
              checked={projectNotifications}
              onChange={event => setProjectNotifications(event.target.checked)}
              className={toggleClass}
            />
          </label>

          <div className="border-t border-[#EDF1ED]" />

          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#142C23]">
                Task Reminders
              </p>
              <p className="mt-1 text-xs text-[#718078]">
                Receive reminders about pending tasks and deadlines.
              </p>
            </div>
            <input
              type="checkbox"
              checked={taskNotifications}
              onChange={event => setTaskNotifications(event.target.checked)}
              className={toggleClass}
            />
          </label>
        </div>
      </section>

      {/* Security Settings */}
      <section className="rounded-2xl border border-[#DCE5DC] bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-[#EAF3ED] p-3 text-[#075B43]">
            <ShieldCheck size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[#142C23]">Security Settings</h2>
            <p className="mt-1 text-sm text-[#718078]">
              Update your account password.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <label htmlFor="currentPassword" className="mb-2 block text-sm font-semibold text-[#142C23]">
              Current Password
            </label>
            <input
              id="currentPassword"
              type="password"
              autoComplete="current-password"
              value={currentPassword}
              onChange={event => setCurrentPassword(event.target.value)}
              placeholder="Enter current password"
              className="h-12 w-full rounded-xl border border-[#DCE5DC] px-4 text-sm outline-none focus:border-[#318F78] sm:max-w-lg"
            />
          </div>

          <div>
            <label htmlFor="newPassword" className="mb-2 block text-sm font-semibold text-[#142C23]">
              New Password
            </label>
            <input
              id="newPassword"
              type="password"
              autoComplete="new-password"
              value={newPassword}
              onChange={event => setNewPassword(event.target.value)}
              placeholder="Enter new password"
              className="h-12 w-full rounded-xl border border-[#DCE5DC] px-4 text-sm outline-none focus:border-[#318F78] sm:max-w-lg"
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold text-[#142C23]">
              Confirm New Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={event => setConfirmPassword(event.target.value)}
              placeholder="Confirm new password"
              className="h-12 w-full rounded-xl border border-[#DCE5DC] px-4 text-sm outline-none focus:border-[#318F78] sm:max-w-lg"
            />
          </div>

          <p className="flex items-center gap-2 text-xs text-[#718078]">
            <LockKeyhole size={14} />
            Use at least 8 characters for a new password.
          </p>
        </div>
      </section>

      {/* Save Changes */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {message && (
          <p
            role="status"
            className={`flex items-center gap-2 text-sm font-medium ${
              message === 'Settings saved successfully.'
                ? 'text-emerald-700'
                : 'text-rose-600'
            }`}
          >
            {message === 'Settings saved successfully.' && (
              <CheckCircle2 size={18} />
            )}
            {message}
          </p>
        )}

        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#075B43] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#064A37] hover:shadow-md active:scale-[0.98] sm:ml-auto"
        >
          <Save size={18} />
          Save Changes
        </button>
      </div>
    </form>
  )
}

export default SettingsPage
