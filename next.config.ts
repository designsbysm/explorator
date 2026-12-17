import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	allowedDevOrigins: ["192.168.4.*"],
	experimental: {
		agentFeedback: false,
	},
	output: "standalone",
	turbopack: {
		rules: {
			"*.css": {
				as: "*.css",
				loaders: ["@tailwindcss/turbopack"],
			},
		},
	},
};

export default nextConfig;
