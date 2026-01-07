export default function ContentPage({ title, subject, children }) {
  return (
    <section className="content-page">
      <header className="content-header">
        <h1 className="content-title">{title}</h1>
        <p className="content-subject">{subject}</p>
      </header>

      <article className="content-body">{children}</article>
    </section>
  );
}
