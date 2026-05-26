import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Dashboard() {
  const [apps, setApps] = useState([]);
  const [name, setName] = useState("");
  const { user } = useAuth();

  const fetchApps = async () => {
    const res = await api.get("/applications");
    setApps(res.data.data.applications);
  };

  useEffect(() => {
    fetchApps();
  }, []);

  const createApp = async () => {
    await api.post("/applications", { name });
    setName("");
    fetchApps();
  };

  const deleteApp = async (name) => {
    await api.delete(`/applications/${name}`);
    fetchApps();
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <p>API KEY: {user?.apiKey}</p>

      <input
        placeholder="App name (no spaces)"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={createApp}>Create</button>

      {apps.map((app) => (
        <div key={app._id}>
          <Link to={`/app/${app.name}`}>{app.name}</Link>
          <button onClick={() => deleteApp(app.name)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
