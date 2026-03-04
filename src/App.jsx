import "./App.css";
import { Route, Routes } from "react-router";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import TopicsPage from "./pages/TopicsPage";
import TopicContent from "./components/TopicContent";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route index element={<HomePage />} />

        <Route path="/topics" element={<TopicsPage />}></Route>
        <Route path="/topics/:id" element={<TopicContent />} />
      </Routes>
    </>
  );
}

export default App;
