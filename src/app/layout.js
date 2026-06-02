import "./globals.css";

export const metadata = {
  title: "List App",
  description: "Simple Next.js List App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <h2>List App</h2>

          <div>
            <a href="/">Home</a>
            <a href="/list-page">List Page</a>
          </div>
        </nav>

        <main>{children}</main>
      </body>
    </html>
  );
}