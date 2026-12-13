// 'Tis what you see, 'tis the page
import express from 'express';

const app = express();

app.get('/', (_request, response) => {
  const version = process.env.APP_VERSION ?? 'development';
  // It's merely just this pretty much, 3 HTML lines
  response.type('html').send(`
    <h1>CI/CD Lab</h1>
    <p>The application is running, verily, I am doing this, lo and behold.</p>
    <p>Version ${version}</p>
  `);
});
// And a health response so that we know the status is OK
app.get('/api/health', (_request, response) => {
  response.json({
    status: 'ok',
  });
});

export default app;
