/** @type {import('next').NextConfig} */
const nextConfig = {
  // The demo imports the component from the repo root (one level up), so allow
  // Next to compile files from outside the example/ directory.
  outputFileTracingRoot: import.meta.dirname + '/..',
};

export default nextConfig;
