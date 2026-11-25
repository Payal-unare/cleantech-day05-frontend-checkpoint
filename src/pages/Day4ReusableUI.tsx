
import { useState } from 'react'
import type { FormEvent } from 'react'

import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Table from '../components/ui/Table'

type Task = {
  id: number
  title: string
  status: string
}

const sampleTasks: Task[] = [
  {
    id: 1,
    title: 'Reusable Button Component',
    status: 'Completed',
  },
  {
    id: 2,
    title: 'Reusable Input Component',
    status: 'Completed',
  },
  {
    id: 3,
    title: 'Reusable Table Component',
    status: 'Completed',
  },
  {
    id: 4,
    title: 'Form Validation',
    status: 'In Progress',
  },
]

export default function Day4ReusableUI() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [search, setSearch] = useState('')

  // Search and filter tasks
  const filteredTasks = sampleTasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase()),
  )

  // Handle form submission
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!name.trim() || !email.trim()) {
      setMessage('Please fill in all fields.')
      return
    }

    // Validate email address
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(email)) {
      setMessage('Please enter a valid email address.')
      return
    }

    setMessage(`Form submitted successfully. Welcome, ${name}!`)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="mx-auto max-w-6xl space-y-8">

        {/* Header */}
        <header>
          <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
            CleanTech • Training Day 4
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Reusable UI & Testing
          </h1>

          <p className="mt-2 text-gray-600">
            Demonstration of reusable components, form validation,
            and list filtering.
          </p>
        </header>

        {/* Section 1: Reusable Button */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            1. Reusable Button Component
          </h2>

          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() => setMessage('Primary button clicked!')}
            >
              Primary Button
            </Button>

            <Button
              variant="secondary"
              onClick={() => setMessage('Secondary button clicked!')}
            >
              Secondary Button
            </Button>

            <Button
              variant="danger"
              onClick={() => setMessage('Danger button clicked!')}
            >
              Danger Button
            </Button>
          </div>
        </section>

        {/* Section 2: Reusable Input and Form Validation */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            2. Reusable Input & Form Validation
          </h2>

          <form
            onSubmit={handleSubmit}
            className="max-w-xl space-y-4"
          >
            <Input
              label="Full Name"
              placeholder="Enter your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <Button type="submit">
              Submit Form
            </Button>
          </form>

          {/* Form and button feedback */}
          {message && (
            <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-800">
              {message}
            </p>
          )}
        </section>

        {/* Section 3: Reusable Table and Search */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            3. Reusable Table & List Filtering
          </h2>

          <div className="mb-4 max-w-sm">
            <Input
              label="Search Tasks"
              placeholder="Search by task name..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <Table
            columns={[
              { key: 'id', label: 'ID' },
              { key: 'title', label: 'Task' },
              { key: 'status', label: 'Status' },
            ]}
            data={filteredTasks}
          />

          <p className="mt-3 text-sm text-gray-500">
            Showing {filteredTasks.length} of {sampleTasks.length} tasks
          </p>
        </section>

        {/* Footer */}
        <footer className="text-center text-sm text-gray-500">
          Day 4 • CleanTech Admin Portal
        </footer>

      </div>
    </div>
  )
}
