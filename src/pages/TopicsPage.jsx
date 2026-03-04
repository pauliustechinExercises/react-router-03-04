import { useState, useEffect } from "react";
import { NavLink } from "react-router";
import { getAllTopics } from "../services/getService";

const TopicsPage = () => {

  const [topics, setTopics] = useState([]);

  useEffect(() => async () => {
    try {
      const response = await getAllTopics();
      setTopics(response);
    } catch (error) {
      console.error(error)
    }
  }, []);

  return (
    <div className="text-start p-25">
      <h1 className="text-3xl text-cyan-600">Latest Blog Posts...</h1>
      <nav className="flex flex-col text-lg font-bold underline">
        {topics.map((topic) => {
          return <NavLink to={`${topic.id}`} key={topic.id}>{topic.title}</NavLink>
        })}
      </nav>
    </div>
  );
};

export default TopicsPage;
