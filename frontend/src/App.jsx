import { useEffect, useState } from "react";
import axios from "axios";
import { Routes, Route, Link } from "react-router-dom";
import About from "./pages/About";

const API_URL = import.meta.env.VITE_API_URL;

function Home() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/api/tasks`);
      setTasks(res.data);
    } catch (error) {
      setMessage("Không thể tải danh sách công việc");
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setMessage("Vui lòng nhập tên công việc");
      return;
    }

    try {
      await axios.post(`${API_URL}/api/tasks`, { title });
      setTitle("");
      setMessage("Thêm công việc thành công");
      fetchTasks();
    } catch (error) {
      setMessage("Thêm công việc thất bại");
    }
  };

  const toggleTask = async (task) => {
    try {
      await axios.put(`${API_URL}/api/tasks/${task._id}`, {
        completed: !task.completed
      });
      setMessage("Cập nhật trạng thái thành công");
      fetchTasks();
    } catch (error) {
      setMessage("Cập nhật trạng thái thất bại");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="page">
      <div className="card">
        <h1>Todo App</h1>
        <p>Ứng dụng quản lý công việc cá nhân</p>

        <form onSubmit={addTask} className="task-form">
          <input
            type="text"
            placeholder="Nhập công việc mới"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit">Thêm</button>
        </form>

        {message && <p className="message">{message}</p>}

        {loading ? (
          <p>Đang tải dữ liệu...</p>
        ) : tasks.length === 0 ? (
          <p>Chưa có công việc nào</p>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task._id} className="task-item">
                <div>
                  <span className={task.completed ? "done" : ""}>
                    {task.title}
                  </span>
                  <p className="status">
                    Trạng thái: {task.completed ? "Hoàn thành" : "Chưa hoàn thành"}
                  </p>
                </div>
                <button onClick={() => toggleTask(task)}>
                  {task.completed ? "Đánh dấu chưa xong" : "Đánh dấu hoàn thành"}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <nav className="navbar">
        <Link to="/">Trang chủ</Link>
        <Link to="/about">/about</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}
