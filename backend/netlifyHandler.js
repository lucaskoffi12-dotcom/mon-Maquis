const serverless = require('serverless-http');
const { app, ensureDbInitialized } = require('./server');

const expressHandler = serverless(app);

exports.handler = async (event, context) => {
  await ensureDbInitialized();

  if (event.path && event.path.startsWith('/.netlify/functions/api')) {
    event.path = '/api' + event.path.slice('/.netlify/functions/api'.length);
  }
  if (event.rawUrl) {
    event.rawUrl = event.rawUrl.replace('/.netlify/functions/api', '/api');
  }

  return expressHandler(event, context);
};
