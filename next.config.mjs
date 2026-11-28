/** @type {import('next').NextConfig} */
const nextConfig = {
  // সম্পূর্ণ স্ট্যাটিক এক্সপোর্ট — `npm run build` করলে `out/` ফোল্ডারে HTML তৈরি হবে
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
