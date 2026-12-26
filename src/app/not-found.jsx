import Link from "next/link";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "65vh",
        display: "grid",
        placeItems: "center",
        padding: "64px 20px",
        textAlign: "center",
      }}
    >
      <div>
        <p style={{ marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.12em" }}>404</p>
        <h1>That page could not be found</h1>
        <p>Browse Falcoon&apos;s fitness business services or return to the homepage.</p>
        <p>
          <Link href="/">Return to homepage</Link>
        </p>
      </div>
    </main>
  );
}
