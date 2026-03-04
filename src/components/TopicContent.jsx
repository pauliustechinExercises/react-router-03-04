import { useParams } from "react-router";
import { getTopic } from "../services/getService";
import { useEffect, useState } from "react";

const TopicContent = () => {
  const { id } = useParams();
  const [topic, setTopic] = useState([]);

  useEffect(
    () => async () => {
      try {
        const topicFromDb = await getTopic(id);
        setTopic(topicFromDb);
      } catch (error) {
        console.error(error);
      }
    },
    [id],
  );

  return (
    <div className="p-25 text-start">
      <h1 className="text-cyan-600 text-3xl font-bold mb-6">{topic.title}</h1>
      <p>{topic.content}</p>
    </div>
  );
};

export default TopicContent;
