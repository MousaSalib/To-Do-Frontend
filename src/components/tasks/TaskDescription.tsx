import { useState } from "react";

interface TaskDescriptionProps {
  description: string;
  wordLimit?: number;
}

const TaskDescription = ({
  description,
  wordLimit = 15,
}: TaskDescriptionProps) => {
  const [expanded, setExpanded] = useState(false);

  const words = description.split(" ");
  const isLong = words.length > wordLimit;
  const descToShow = expanded
    ? description
    : words.slice(0, wordLimit).join(" ") + (isLong ? "..." : "");

  return (
    <p className="text-sm opacity-80">
      {descToShow}
      {isLong && (
        <button
          onClick={() => setExpanded((prev) => !prev)}
          className="text-blue-400 ml-2 hover:underline"
        >
          {expanded ? "See less" : "See more"}
        </button>
      )}
    </p>
  );
};

export default TaskDescription;
