
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Search, UserPlus, Loader2, RefreshCw } from 'lucide-react';

interface ApiUser {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
}

export default function Day2ApiList() {
  const [users, setUsers] = useState<ApiUser[]>([]);
  const [search, setSearch] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function loadUsers(signal?: AbortSignal) {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users',
        { signal }
      );

      if (!response.ok) {
        throw new Error('Unable to fetch users.');
      }

      const data: ApiUser[] = await response.json();
      setUsers(data);
    } catch (err) {
      if (err instanceof Error && err.name !== 'AbortError') {
        setError(err.message || 'Something went wrong.');
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    const controller = new AbortController();

    void loadUsers(controller.signal);

    return () => controller.abort();
  }, []);

  const filteredUsers = users.filter(user =>
    `${user.name} ${user.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess('');

    if (!name.trim() || !email.trim()) {
      return;
    }

    const newUser: ApiUser = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      company: { name: 'New Member' },
    };

    setUsers(current => [newUser, ...current]);
    setName('');
    setEmail('');
    setSuccess('User added successfully!');
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#142C23]">
          Day 2 — API User List
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Search, add, and manage users from an API.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid gap-3 rounded-2xl border border-[#DCE5DC] bg-white p-5 sm:grid-cols-3"
      >
        <input
          value={name}
          onChange={event => setName(event.target.value)}
          placeholder="Full name"
          required
          minLength={2}
          className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#318F78]"
        />

        <input
          type="email"
          value={email}
          onChange={event => setEmail(event.target.value)}
          placeholder="Email address"
          required
          className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#318F78]"
        />

        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#075B43] px-4 py-3 font-semibold text-white hover:bg-[#064A37]"
        >
          <UserPlus size={18} />
          Add User
        </button>
      </form>

      {success && (
        <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">
          {success}
        </p>
      )}

      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          value={search}
          onChange={event => setSearch(event.target.value)}
          placeholder="Search name or email..."
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 outline-none focus:border-[#318F78]"
        />
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-3 py-12 text-gray-500">
          <Loader2 className="animate-spin" />
          Loading users...
        </div>
      ) : error ? (
        <div className="rounded-xl bg-red-50 p-5 text-red-700">
          <p>{error}</p>
          <button
            onClick={() => void loadUsers()}
            className="mt-3 flex items-center gap-2 font-semibold"
          >
            <RefreshCw size={16} />
            Try again
          </button>
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="rounded-xl bg-gray-50 p-8 text-center text-gray-500">
          No users found.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#DCE5DC] bg-white">
          <table className="w-full text-left">
            <thead className="bg-[#F5F8F4] text-sm text-gray-600">
              <tr>
                <th className="px-5 py-4">Name</th>
                <th className="px-5 py-4">Email</th>
                <th className="px-5 py-4">Company</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-medium text-[#142C23]">
                    {user.name}
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-600">
                    {user.email}
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-600">
                    {user.company.name}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-sm text-gray-500">
        Showing {filteredUsers.length} of {users.length} users
      </p>
    </div>
  );
}
