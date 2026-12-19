import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axiosInstance";

const Edit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { accessToken } = useAuth();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState([]);
  const handleTagsChange = (e) => {
    setTags(Array.from(e.target.selectedOptions, (option) => option.value));
  };
  const [color, setColor] = useState("#FFFFFF");
  const [errorMessage, setErrorMessage] = useState("");

  const [isPinned, setIsPinned] = useState(false);
  const [isArchived, setIsArchived] = useState(false);

  useEffect(() => {
    if (!accessToken) return;

    const fetchNote = async () => {
      try {
        const response = await api.get(`/note/list/${id}`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        const note = response.data.note;
        setTitle(note.title);
        setContent(note.content);
        setTags(note.tags || []);
        setColor(note.color || "#FFFFFF");
        setIsPinned(note.isPinned);
        setIsArchived(note.isArchived);
      } catch (error) {
        setErrorMessage(
          error.response?.data?.message || "Note load nahi ho paya.",
        );
      }
    };

    fetchNote();
  }, [id, accessToken]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      await api.put(
        `/note/update/${id}`,
        { title, content, tags, color, isPinned, isArchived },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      navigate(isArchived ? "/archive" : "/list");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Note update nahi ho paya.",
      );
    }
  };

  return (
    <div>
      Edit note: {id}
      {errorMessage && <p role="alert">{errorMessage}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="tags">Tags</label>
          <select id="tags" multiple value={tags} onChange={handleTagsChange}>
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
            value={color}
            onChange={(e) => setColor(e.target.value)}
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

        <button type="submit">Save changes</button>
      </form>
    </div>
  );
};

export default Edit;
