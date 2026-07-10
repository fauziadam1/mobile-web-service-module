import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { Layout } from "./components/layout.jsx";
import BookmarkProvider from "./components/bookmark-provider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <BookmarkProvider>
        <Layout>
          <App />
        </Layout>
      </BookmarkProvider>
    </BrowserRouter>
  </StrictMode>,
);
