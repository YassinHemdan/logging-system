import { PieChart, Pie, Cell, Tooltip } from "recharts";

export default function Charts({ logs }) {
  const data = ["INFO", "WARN", "ERROR"].map((level) => ({
    name: level,
    value: logs.filter((l) => l.level === level).length,
  }));

  return (
    <PieChart width={300} height={300}>
      <Pie data={data} dataKey="value">
        {data.map((_, i) => (
          <Cell key={i} />
        ))}
      </Pie>
      <Tooltip />
    </PieChart>
  );
}
