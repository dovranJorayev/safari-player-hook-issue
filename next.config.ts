import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  webpack: (config) => {
    // Custom webpack configuration
    
    // Add any custom webpack rules or plugins here
    // For example, to handle specific file types or modify build behavior
    
    // Important: return the modified config
    return config;
  },
};

export default nextConfig;
