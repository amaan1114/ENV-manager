import process from "node:process";

const apiUrl = process.env.API_URL ?? "http://localhost:4000";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The browser calls /api/*, and Next forwards it to the backend. This keeps
  // the session cookies on one origin, so the backend needs no CORS setup.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${apiUrl}/:path*` }];
  },
};

export default nextConfig;
