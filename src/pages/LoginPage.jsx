import { useState } from 'react'
import { Link } from 'react-router-dom'

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()

    // Your login logic here
    console.log('Login')
  }

  return (
    <main className="min-h-screen bg-linear-to-br from-emerald-50 via-white to-lime-50">
      <div className="container-page flex min-h-screen items-center justify-center py-10">

        <div className="grid w-full max-w-6xl overflow-hidden rounded bg-white shadow-2xl shadow-emerald-200/40 lg:grid-cols-2">

          {/* Left Side */}
          <div className="hidden bg-linear-to-br from-emerald-700 via-green-700 to-lime-600 p-12 text-white lg:flex lg:flex-col lg:justify-center">

            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 text-4xl font-black backdrop-blur">
              VC
            </div>

            <h1 className="text-5xl font-black leading-tight">
              Welcome Back
            </h1>

            <p className="mt-6 text-lg leading-8 text-emerald-50">
              Sign in to access your Ayurvedic medicines, prescriptions,
              orders and wellness products.
            </p>

            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4">
                <span className="text-2xl">🌿</span>
                <p>100% Genuine Ayurvedic Products</p>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-2xl">🚚</span>
                <p>Fast & Secure Delivery</p>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-2xl">🔒</span>
                <p>Safe & Encrypted Login</p>
              </div>

            </div>

          </div>

          {/* Right Side */}
          <div className="p-8 sm:p-12">

            <div className="mx-auto max-w-md">

              <div className="text-center">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-r from-emerald-600 to-lime-500 text-2xl font-black text-white shadow-lg lg:hidden">
                  VC
                </div>

                <h2 className="mt-6 text-4xl font-black text-stone-900">
                  Login
                </h2>

                <p className="mt-3 text-stone-500">
                  Login to continue your wellness journey.
                </p>

              </div>

              <form
                onSubmit={handleSubmit}
                className="mt-10 space-y-6"
              >

                {/* Email */}

                <div>

                  <label className="mb-2 block font-semibold text-stone-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="h-14 w-full rounded-xl border border-emerald-200 bg-emerald-50/40 px-5 outline-none transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                    required
                  />

                </div>

                {/* Password */}

                <div>

                  <label className="mb-2 block font-semibold text-stone-700">
                    Password
                  </label>

                  <div className="relative">

                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      className="h-14 w-full rounded-xl border border-emerald-200 bg-emerald-50/40 px-5 pr-16 outline-none transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                      required
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 font-semibold text-emerald-700"
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>

                  </div>

                </div>

                {/* Remember */}

                <div className="flex items-center justify-between">

                  <label className="flex items-center gap-2 text-sm text-stone-600">
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-emerald-600"
                    />
                    Remember Me
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-sm font-semibold text-emerald-700 hover:text-emerald-900"
                  >
                    Forgot Password?
                  </Link>

                </div>

                {/* Button */}

                <button
                  type="submit"
                  className="h-14 w-full rounded-xl bg-linear-to-r from-emerald-600 via-green-600 to-lime-500 text-lg font-bold text-white shadow-xl shadow-emerald-300 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]"
                >
                  Login
                </button>

              </form>

              {/* Divider */}

              <div className="my-8 flex items-center gap-4">

                <div className="h-px flex-1 bg-stone-200"></div>

                <span className="text-sm text-stone-400">
                  OR
                </span>

                <div className="h-px flex-1 bg-stone-200"></div>

              </div>

              {/* Signup */}

              <p className="text-center text-stone-600">

                Don't have an account?{' '}

                <Link
                  to="/register"
                  className="font-bold text-emerald-700 hover:text-emerald-900"
                >
                  Create Account
                </Link>

              </p>

            </div>

          </div>

        </div>

      </div>
    </main>
  )
}