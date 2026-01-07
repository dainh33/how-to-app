import { useParams, Link } from "react-router-dom";
import ContentPage from "./ContentPage.jsx";
import { lessons } from "./lessons.jsx";

export default function Lesson() {
  const { slug } = useParams();
  const lesson = lessons[slug];

  if (!lesson) {
    return (
      <div className="content-page">
        <h1 className="content-title">Lesson not found</h1>
        <p className="content-subject">
          No lesson exists for <code>{slug}</code>.
        </p>
        <p>
          Go back <Link to="/">home</Link>.
        </p>
      </div>
    );
  }

  return (
    <ContentPage title={lesson.title} subject={lesson.subject}>
      {lesson.body}
    </ContentPage>
  );
}
