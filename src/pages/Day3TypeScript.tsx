
import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import type { ApiPost, CreatePostInput } from '../types/api';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export default function Day3TypeScript() {
  const [posts, setPosts] = useState<ApiPost[]>([]);
  const [search, setSearch] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<CreatePostInput>({
    title: '',
    body: '',
  });

  useEffect(() => {
    const controller = new AbortController();

    const loadPosts = async (): Promise<void> => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Unable to load posts.');
        }

        const data: ApiPost[] = await response.json();
        setPosts(data);
      } catch (err: unknown) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error ? err.message : 'Something went wrong.'
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void loadPosts();

    return () => {
      controller.abort();
    };
  }, []);

  const handleSearch = (event: ChangeEvent<HTMLInputElement>): void => {
    setSearch(event.target.value);
  };

  const handleFormChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    if (!formData.title.trim() || !formData.body.trim()) {
      setError('Please enter both title and description.');
      return;
    }

    const newPost: ApiPost = {
      userId: 1,
      id: Date.now(),
      title: formData.title.trim(),
      body: formData.body.trim(),
    };

    setPosts((previous) => [newPost, ...previous]);
    setFormData({ title: '', body: '' });
    setError(null);
  };

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Day 3: TypeScript Essentials
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Typed API responses, state, events, and form handling.
        </p>
      </div>

      <input
        type="text"
        value={search}
        onChange={handleSearch}
        placeholder="Search posts..."
        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700"
      />

      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-xl border border-gray-200 bg-white p-5"
      >
        <h2 className="font-semibold text-gray-800">Add a post</h2>

        <input
          name="title"
          value={formData.title}
          onChange={handleFormChange}
          placeholder="Post title"
          className="w-full rounded-lg border border-gray-300 px-3 py-2"
        />

        <textarea
          name="body"
          value={formData.body}
          onChange={handleFormChange}
          placeholder="Post description"
          rows={3}
          className="w-full rounded-lg border border-gray-300 px-3 py-2"
        />

        <button
          type="submit"
          className="rounded-lg bg-[#173D32] px-5 py-2 text-white hover:bg-[#245644]"
        >
          Add Post
        </button>
      </form>

      {loading && (
        <p className="text-gray-500">Loading posts...</p>
      )}

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && filteredPosts.length === 0 && (
        <p className="text-gray-500">No posts found.</p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="rounded-xl border border-gray-200 bg-white p-5"
          >
            <h3 className="font-semibold text-gray-900">
              {post.title}
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              {post.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

