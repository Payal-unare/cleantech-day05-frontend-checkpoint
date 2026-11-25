
import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  Search,
  UserPlus,
  Users,
  UserCheck,
  UserX,
  Trash2,
  X,
} from 'lucide-react';

import {
  getAllUsers,
  getCurrentUser,
  type BackendUser,
} from '../services/api';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
}


function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [currentRole, setCurrentRole] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Employee');

  const isAdmin =
    currentRole.trim().toLowerCase() === 'administrator';

  useEffect(() => {
    let isMounted = true;

    async function loadPage() {
      setLoading(true);
      setError('');

      try {
        const token =
          localStorage.getItem('cleantech_token') ||
          sessionStorage.getItem('cleantech_token');

        if (!token) {
          throw new Error(
            'Your session has expired. Please sign in again.',
          );
        }

        const profileResponse = await getCurrentUser(token);
        const profile =
  profileResponse.user ??
  profileResponse;

        const roleFromServer = String(
          profile.role ?? '',
        ).trim();

        if (isMounted) {
          setCurrentRole(roleFromServer);
        }

        if (
          roleFromServer.toLowerCase() !==
          'administrator'
        ) {
          if (isMounted) {
            setUsers([]);
            setError(
              'Access denied. Administrator permission required.',
            );
          }
          return;
        }

        const response = await getAllUsers(token);

        if (isMounted) {
          setUsers(
            response.users.map(
              (user: BackendUser) => ({
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                status: user.status,
              }),
            ),
          );
        }
      } catch (err) {
        if (isMounted) {
          setUsers([]);
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load user management.',
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void loadPage();

    return () => {
      isMounted = false;
    };
  }, []);

  const activeUsers = users.filter(
    user => user.status === 'Active',
  ).length;

  const inactiveUsers =
    users.length - activeUsers;

  const filteredUsers = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return users.filter(user => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchValue) ||
        user.email.toLowerCase().includes(searchValue);

      const matchesFilter =
        filter === 'All' || user.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [users, search, filter]);

  const addUser = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!isAdmin) return;

    const normalizedEmail =
      email.trim().toLowerCase();

    if (
      users.some(
        user =>
          user.email.toLowerCase() ===
          normalizedEmail,
      )
    ) {
      alert('A user with this email already exists.');
      return;
    }

    const newUser: User = {
      id: String(Date.now()),
      name: name.trim(),
      email: normalizedEmail,
      role,
      status: 'Active',
    };

    setUsers(current => [...current, newUser]);

    setName('');
    setEmail('');
    setRole('Employee');
    setShowForm(false);
  };

  const toggleStatus = (id: string) => {
    if (!isAdmin) return;

    setUsers(current =>
      current.map(user =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === 'Active'
                  ? 'Inactive'
                  : 'Active',
            }
          : user,
      ),
    );
  };

  const deleteUser = (id: string) => {
    if (!isAdmin) return;

    if (
      !window.confirm(
        'Are you sure you want to delete this user?',
      )
    ) {
      return;
    }

    setUsers(current =>
      current.filter(user => user.id !== id),
    );
  };

  if (!loading && !isAdmin) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
        <h2 className="text-base font-semibold text-red-800">
          Access denied
        </h2>

        <p className="mt-1 text-sm text-red-700">
          Administrator permission is required to
          manage users.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#173D32] border-t-transparent" />

          <span className="ml-3 text-sm text-gray-600">
            Checking permissions and loading users...
          </span>
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="text-sm font-medium text-red-700">
            {error}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                title: 'Total Users',
                value: users.length,
                icon: Users,
              },
              {
                title: 'Active Users',
                value: activeUsers,
                icon: UserCheck,
              },
              {
                title: 'Inactive Users',
                value: inactiveUsers,
                icon: UserX,
              },
            ].map(item => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#DCE5DC] bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-[#718078]">
                      {item.title}
                    </p>

                    <Icon
                      size={21}
                      className="text-[#318F78]"
                    />
                  </div>

                  <h3 className="mt-4 text-3xl font-bold text-[#142C23]">
                    {item.value}
                  </h3>
                </div>
              );
            })}
          </div>

          <section className="overflow-hidden rounded-2xl border border-[#DCE5DC] bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-[#EDF1ED] p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <h2 className="text-lg font-bold text-[#142C23]">
                  All Users
                </h2>

                <p className="mt-1 text-sm text-[#718078]">
                  Manage your workspace members.
                </p>
              </div>

              {isAdmin && (
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#075B43] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#064A37]"
                >
                  <UserPlus size={18} />
                  Add User
                </button>
              )}
            </div>

            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:p-6">
              <div className="relative flex-1">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91A096]"
                />

                <input
                  value={search}
                  onChange={event =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search by name or email..."
                  className="h-12 w-full rounded-xl border border-[#DCE5DC] bg-[#FAFCF9] pl-11 pr-4 text-sm outline-none focus:border-[#318F78] focus:ring-2 focus:ring-[#318F78]/10"
                />
              </div>

              <select
                value={filter}
                onChange={event =>
                  setFilter(event.target.value)
                }
                className="h-12 rounded-xl border border-[#DCE5DC] bg-white px-4 text-sm outline-none focus:border-[#318F78]"
              >
                <option value="All">All Users</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-[#F5F8F4] text-xs uppercase tracking-wider text-[#718078]">
                  <tr>
                    <th className="px-6 py-4 font-semibold">
                      User
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Role
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Status
                    </th>

                    <th className="px-6 py-4 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#EDF1ED]">
                  {filteredUsers.map(user => (
                    <tr
                      key={user.id}
                      className="transition-colors hover:bg-[#FAFCF9]"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E3EEE5] text-sm font-bold text-[#075B43]">
                            {user.name
                              .split(' ')
                              .map(part => part[0])
                              .join('')
                              .slice(0, 2)
                              .toUpperCase()}
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-[#142C23]">
                              {user.name}
                            </p>

                            <p className="mt-1 text-xs text-[#91A096]">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm text-[#53685D]">
                        {user.role}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                            user.status === 'Active'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        {isAdmin && (
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                toggleStatus(user.id)
                              }
                              title={
                                user.status === 'Active'
                                  ? 'Deactivate user'
                                  : 'Activate user'
                              }
                              className="rounded-lg p-2 text-[#318F78] transition hover:bg-[#EAF3ED]"
                            >
                              {user.status === 'Active' ? (
                                <UserX size={18} />
                              ) : (
                                <UserCheck size={18} />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                deleteUser(user.id)
                              }
                              title="Delete user"
                              className="rounded-lg p-2 text-rose-600 transition hover:bg-rose-50"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}

                  {filteredUsers.length === 0 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-6 py-12 text-center text-sm text-[#718078]"
                      >
                        No users found. Try another search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-[#EDF1ED] px-6 py-4 text-xs text-[#718078]">
              Showing {filteredUsers.length} of {users.length} users
            </div>
          </section>

          {isAdmin && showForm && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#061F19]/60 p-4 backdrop-blur-sm">
              <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#142C23]">
                      Add New User
                    </h3>

                    <p className="mt-1 text-sm text-[#718078]">
                      Enter the new member's details.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    aria-label="Close form"
                    className="rounded-lg p-2 text-[#718078] hover:bg-slate-100"
                  >
                    <X size={20} />
                  </button>
                </div>

                <form
                  onSubmit={addUser}
                  className="space-y-4"
                >
                  <div>
                    <label
                      htmlFor="userName"
                      className="mb-2 block text-sm font-semibold text-[#142C23]"
                    >
                      Full Name
                    </label>

                    <input
                      id="userName"
                      value={name}
                      onChange={event =>
                        setName(event.target.value)
                      }
                      required
                      placeholder="Enter full name"
                      className="h-12 w-full rounded-xl border border-[#DCE5DC] px-4 text-sm outline-none focus:border-[#318F78]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="userEmail"
                      className="mb-2 block text-sm font-semibold text-[#142C23]"
                    >
                      Email Address
                    </label>

                    <input
                      id="userEmail"
                      type="email"
                      value={email}
                      onChange={event =>
                        setEmail(event.target.value)
                      }
                      required
                      placeholder="Enter email address"
                      className="h-12 w-full rounded-xl border border-[#DCE5DC] px-4 text-sm outline-none focus:border-[#318F78]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="userRole"
                      className="mb-2 block text-sm font-semibold text-[#142C23]"
                    >
                      Role
                    </label>

                    <select
                      id="userRole"
                      value={role}
                      onChange={event =>
                        setRole(event.target.value)
                      }
                      className="h-12 w-full rounded-xl border border-[#DCE5DC] bg-white px-4 text-sm outline-none focus:border-[#318F78]"
                    >
                      <option value="Employee">
                        Employee
                      </option>

                      <option value="Manager">
                        Manager
                      </option>

                      <option value="Administrator">
                        Administrator
                      </option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="mt-3 flex h-12 w-full items-center justify-center rounded-xl bg-[#075B43] text-sm font-semibold text-white transition hover:bg-[#064A37]"
                  >
                    Create User
                  </button>
                </form>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default UsersPage;
