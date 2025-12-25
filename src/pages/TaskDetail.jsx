import { useParams } from "react-router-dom";

export default function TaskDetail() {
  const { id } = useParams();
  return <h2>Task Detail for ID: {id}</h2>;
}
