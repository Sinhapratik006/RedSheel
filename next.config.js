const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async redirects() {
    return [
      { source: "/results", destination: "/", statusCode: 301 },
      // Old staging host to the live domain. Off by default, so the staging site
      // can serve itself. Set REDIRECT_STAGING_TO_LIVE=1 once redsheel.com is live.
      ...(process.env.REDIRECT_STAGING_TO_LIVE === "1"
        ? [
            {
              source: "/:path*",
              has: [{ type: "host", value: "redsheel.whynesspower.com" }],
              destination: "https://redsheel.com/:path*",
              statusCode: 301,
            },
          ]
        : []),
    ];
  },
};

module.exports = nextConfig;
