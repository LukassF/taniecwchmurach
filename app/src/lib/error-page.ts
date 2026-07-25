export function renderErrorPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Something went wrong</title>
    <style>
      body {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        margin: 0;
        font-family: system-ui, sans-serif;
        background: #0a0a0a;
        color: #fafafa;
      }
      .box {
        text-align: center;
        max-width: 28rem;
        padding: 1rem;
      }
      h1 {
        font-size: 1.25rem;
        margin-bottom: 0.5rem;
      }
      p {
        color: #a1a1aa;
        font-size: 0.875rem;
      }
      a {
        display: inline-block;
        margin-top: 1.5rem;
        color: #0a0a0a;
        background: #fafafa;
        text-decoration: none;
        padding: 0.5rem 1rem;
        border-radius: 0.375rem;
        font-size: 0.875rem;
      }
    </style>
  </head>
  <body>
    <div class="box">
      <h1>This page didn't load</h1>
      <p>Something went wrong on our end. You can try refreshing or head back home.</p>
      <a href="/">Go home</a>
    </div>
  </body>
</html>`;
}
