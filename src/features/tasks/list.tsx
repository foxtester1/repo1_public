import { useEffect, useState } from "react";
import { request } from "../../lib/api";

export interface TaskRow {
  id: string;
  identifier: string;
  title: string;
  status: string;
}

export function TaskList({ spaceId }: { spaceId: string }) {
  const [rows, setRows] = useState<TaskRow[]>([]);
  useEffect(() => {
    void request<TaskRow[]>(`/rest/v1/tasks?spaceId=${spaceId}`).then(setRows);
  }, [spaceId]);
  return (
    <ul data-testid="task-list">
      {rows.map((row) => (
        <li key={row.id}>{row.identifier} {row.title}</li>
      ))}
    </ul>
  );
}
