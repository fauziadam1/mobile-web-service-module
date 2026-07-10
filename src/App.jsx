import { Route, Routes } from "react-router";
import HomePage from "./pages/home";
import { Layout } from "./components/layout";
import DiscoverPage from "./pages/discover";
import DetailPost from "./pages/detail-post";
import SettingPage from "./pages/settings";
import BookmarkPage from "./pages/bookmark";
import BookmarkProvider from "./components/bookmark-provider";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/post/:slug" element={<DetailPost />} />
        <Route path="/bookmark" element={<BookmarkPage />} />
        <Route path="/settings" element={<SettingPage />} />
      </Routes>
    </>
  );
}

export default App;
