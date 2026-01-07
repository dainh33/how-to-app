export const lessons = {
  tags: {
    title: "HTML Tags",
    subject: "What are tags and how do we use them?",
    body: (
      <>
        <p>
          Tags are the building blocks of HTML. Most tags come in pairs: an
          opening tag and a closing tag.
        </p>

        <h4>Basic shape</h4>
        <pre>
          <code>
            {`<p>Hello</p>`}
            <br></br>
            <h1>{`<h1>Hello</h1>`}</h1>
            <h2>{`<h2>Hello</h2>`}</h2>
            <h3>{`<h3>Hello</h3>`}</h3>
          </code>
        </pre>

        <h4>Common tags</h4>
        <ul>
          <li>
            <code>{`<h1>...</h1>`}</code> Headings
          </li>
          <li>
            <code>{`<p>...</p>`}</code> Paragraphs
          </li>
          <li>
            <code>{`<a href="...">...</a>`}</code> Links
          </li>
          <li>
            <code>{`<img src="..." alt="..." />`}</code> Images
          </li>
        </ul>

        <h4>Attributes</h4>
        <p>
          Attributes live inside the opening tag and add extra info like an{" "}
          <code>href</code> for links.
        </p>
        <pre>
          <code>{`<a href="https://example.com">Visit</a>`}</code>
        </pre>

        <h4>Mini practice</h4>
        <p>Create a link that opens in a new tab:</p>
        <pre>
          <code>{`<a href="https://google.com" target="_blank" rel="noreferrer">Google</a>`}</code>
        </pre>
      </>
    ),
  },

  flexbox: {
    title: "Flexbox",
    subject: "How to align and distribute items like a layout wizard",
    body: (
      <>
        <p>Flexbox is great for one-dimensional layouts (row OR column).</p>

        <h2>Turn it on</h2>
        <pre>
          <code>{`.container { display: flex; }`}</code>
        </pre>

        <h2>Center stuff</h2>
        <pre>
          <code>{`.container {
  display: flex;
  justify-content: center;
  align-items: center;
}`}</code>
        </pre>
      </>
    ),
  },

  grid: {
    title: "CSS Grid",
    subject: "Two-dimensional layouts (rows AND columns) without pain",
    body: (
      <>
        <p>Grid is perfect for page layouts and structured sections.</p>
        <pre>
          <code>{`.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;
}`}</code>
        </pre>
      </>
    ),
  },
};
