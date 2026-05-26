import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

export default function ApplicationDetails() {
  const { name } = useParams();
  const [logs, setLogs] = useState([]);
  const [page, setPage] = useState(1);

  const fetchLogs = async () => {
    const res = await api.get(
      `/applications/${name}/logs?page=${page}&limit=10`,
    );
    setLogs(res.data.data.logs);
  };

  useEffect(() => {
    fetchLogs();
  }, [page]);

  return (
    <div>
      <h2>{name} Logs</h2>

      {logs.map((log) => (
        <div key={log._id}>
          <p>{log.message}</p>
          <span>{log.level}</span>
          <span>Count: {log.count}</span>
        </div>
      ))}

      <button onClick={() => setPage((p) => p - 1)}>Prev</button>
      <button onClick={() => setPage((p) => p + 1)}>Next</button>
    </div>
  );
}
