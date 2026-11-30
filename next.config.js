/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_ACTIONS === "true";
const repositoryName = "premium-estimating-website";

const nextConfig = {
  poweredByHeader: false,
  output: "export",
  trailingSlash: true,
  basePath: isGitHubPages ? `/${repositoryName}` : "",
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
