import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./routes";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/chrome.css";

// ViteReactSSG wires up React Router, prerenders each route to static HTML
// at build time, and hydrates on the client.
export const createRoot = ViteReactSSG({ routes });
