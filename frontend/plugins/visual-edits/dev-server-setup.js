// dev-server-setup.js (cleaned)
const express = require("express");

function setupDevServer(config) {
  config.setupMiddlewares = (middlewares, devServer) => {
    if (!devServer) throw new Error("webpack-dev-server not defined");
    devServer.app.use(express.json());

    // Basic ping for local readiness
    devServer.app.get("/ping", (req, res) => {
      res.json({ status: "ok", time: new Date().toISOString() });
    });

    return middlewares;
  };
  return config;
}

module.exports = setupDevServer;
