import { Route, Routes } from "react-router-dom";
import Layout from "./peges/Layout";
import Home from "./peges/Home";
import Community from "./peges/Community";
import Dashboard from "./peges/Dashboard";
import WriteArticle from "./peges/WriteArticle";
import BlogTitles from "./peges/BlogTitles";
import RemoveBackground from "./peges/RemoveBackground";
import RemoveObject from "./peges/RemoveObject";
import ReviewResume from "./peges/ReviewResume";
import GenerateImages from "./peges/GenerateImages";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/ai" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="write-article" element={<WriteArticle />} />
        <Route path="blog-titles" element={<BlogTitles />} />
        <Route path="generate-images" element={<GenerateImages />} />
        <Route path="remove-background" element={<RemoveBackground />} />
        <Route path="remove-object" element={<RemoveObject />} />
        <Route path="review-resume" element={<ReviewResume />} />
        <Route path="community" element={<Community />} />
      </Route>
    </Routes>
  );
};

export default App;
