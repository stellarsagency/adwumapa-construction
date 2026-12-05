/** @type {import('next').NextConfig} */
const repo = "adwumapa-construction";
const isPages = process.env.GITHUB_PAGES === "true";

const nextConfig = {
  output: isPages ? "export" : undefined,
  basePath: isPages ? `/${repo}` : undefined,
  assetPrefix: isPages ? `/${repo}/` : undefined,
  trailingSlash: true,
  images: isPages
    ? {
        loader: "custom",
        loaderFile: "./lib/image-loader.js",
      }
    : {
        formats: ["image/avif", "image/webp"],
      },
};

export default nextConfig;
