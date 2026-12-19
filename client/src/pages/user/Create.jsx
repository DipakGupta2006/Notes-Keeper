import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppNavbar from "../../components/AppNavbar";
import api from "../../api/axiosInstance";
import { useAuth } from "../../context/AuthContext";

const Create = () => {
  const navigate = useNavigate();
  const { accessToken } = useAuth();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState([]);
  const [color, setColor] = useState("#FFFFFF");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTag = (event) => {
    const selectedTags = Array.from(
      event.target.selectedOptions,
      (option) => option.value,
    );

    setTags(selectedTags);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      await api.post(
        "/note/create",
        {
          title,
          content,
          tags,
          color: color || "#FFFFFF"
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      navigate("/list");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Note create nahi ho paya. Dobara try karein.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <AppNavbar />

      <main>
        <h1>Create a note</h1>

        {errorMessage && <p role="alert">{errorMessage}</p>}

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="title">Title</label>
            <input
              id="title"
              name="title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              name="content"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="tags">Tags</label>
            <select
              id="tags"
              name="tags"
              multiple
              value={tags}
              onChange={handleTag}
            >
              <option value="work">Work</option>
              <option value="personal">Personal</option>
              <option value="study">Study</option>
              <option value="ideas">Ideas</option>
              <option value="todo">Todo</option>
              <option value="important">Important</option>
              <option value="urgent">Urgent</option>
              <option value="finance">Finance</option>
              <option value="health">Health</option>
              <option value="fitness">Fitness</option>
              <option value="shopping">Shopping</option>
              <option value="travel">Travel</option>
              <option value="projects">Projects</option>
              <option value="meetings">Meetings</option>
              <option value="general">General</option>
            </select>
          </div>

          <div>
            <label htmlFor="color">Note color</label>
            <select
              id="color"
              name="color"
              value={color}
              onChange={(event) => setColor(event.target.value)}
            >
              <option value="#FFFFFF">White</option>
              <option value="#F28B82">Coral Red</option>
              <option value="#FBBC04">Warm Yellow</option>
              <option value="#FFF475">Soft Lemon</option>
              <option value="#CCFF90">Mint Green</option>
              <option value="#A7FFEB">Teal</option>
              <option value="#CBF0F8">Sky Blue</option>
              <option value="#AECBFA">Periwinkle Blue</option>
              <option value="#D7AEFB">Lavender</option>
              <option value="#FDCFE8">Soft Pink</option>
              <option value="#E6C9A8">Warm Sand</option>
              <option value="#E8EAED">Light Gray</option>
              <option value="#FFD180">Peach</option>
              <option value="#B9F6CA">Pastel Green</option>
              <option value="#FF8A80">Salmon</option>
            </select>
          </div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Create note"}
          </button>
        </form>
      </main>
    </div>
  );
};

export default Create;
