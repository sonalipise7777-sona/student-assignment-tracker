interface DashboardCardProps {
  title: string;
  value: number | string;
  color?: string;
}

export default function DashboardCard({
  title,
  value,
  color = "bg-blue-100 text-blue-800",
}: DashboardCardProps) {
  return (
    <div className={`p-5 rounded-xl shadow ${color}`}>
      <p className="text-sm font-medium opacity-75">{title}</p>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}