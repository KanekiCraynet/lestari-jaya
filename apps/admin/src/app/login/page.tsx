'use client';

export default function LoginPage() {
  return (
    <div className="from-brand-50 to-brand-100 flex min-h-screen items-center justify-center bg-gradient-to-br">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="text-brand-800 text-2xl font-bold">Admin Panel</h1>
          <p className="mt-2 text-sm text-gray-500">PT Lestari Jaya Bangsa</p>
        </div>
        <form className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="admin@lestari.co.id"
              className="focus:border-brand-500 focus:ring-brand-500 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm transition-colors focus:outline-none focus:ring-1"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Masukkan password"
              className="focus:border-brand-500 focus:ring-brand-500 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm transition-colors focus:outline-none focus:ring-1"
            />
          </div>
          <button
            type="submit"
            className="bg-brand-600 hover:bg-brand-700 w-full rounded-lg py-2.5 text-sm font-medium text-white transition-colors"
          >
            Masuk
          </button>
        </form>
      </div>
    </div>
  );
}
