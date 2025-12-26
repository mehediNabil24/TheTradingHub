module.exports = {
  apps: [
    {
      name: "tbarraza-client",
      script: "node_modules/next/dist/bin/next",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: 3009
      },
    },
  ],
};
