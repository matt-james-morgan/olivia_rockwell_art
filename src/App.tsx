import "./App.css";
import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import Dashboard from "./components/Dashboard";
import Nav from "./components/Nav";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Footer from "./components/Footer";
import {
  Navigate,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import {
  COLLAGE,
  DRAWINGS,
  ILLUSTRATION,
  OIL_PAINTINGS,
  SCREEN_PRINTS,
  WATERCOLOR_PAINTINGS,
} from "./lib/images";
import PageFade from "./components/PageFade";
import { currentPath, PAGE_META, SITE_URL } from "./lib/pageMeta";

const ScrollToTop = () => {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return null;
};

const setMeta = (selector: string, attr: string, value: string) => {
  document.querySelector(selector)?.setAttribute(attr, value);
};

// Per-route title, description and canonical (index.html holds the defaults)
const PageMeta = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = PAGE_META[pathname] ?? PAGE_META["/"];
    const url = SITE_URL + pathname;
    document.title = meta.title;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('meta[property="og:url"]', "content", url);
  }, [pathname]);
  return null;
};

const AnimatedRoutes = () => {
  const location = useLocation();
  const moved = currentPath(location.pathname);
  if (moved) return <Navigate to={moved} replace />;

  return (
    // Keyed by path so every page starts hidden and fades in once its pictures are ready
    <PageFade key={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<Dashboard />} />
        <Route
          path="/collage"
          element={
            <Gallery
              images={Object.entries(COLLAGE).map(([label, image]) => ({
                label,
                image: image as string,
              }))}
            />
          }
        />
        <Route
          path="/drawings"
          element={
            <Gallery
              images={Object.entries(DRAWINGS).map(([label, image]) => ({
                label,
                image: image as string,
              }))}
            />
          }
        />
        <Route
          path="/illustration"
          element={
            <Gallery
              images={Object.entries(ILLUSTRATION).map(([label, image]) => ({
                label,
                image: image as string,
              }))}
            />
          }
        />
        <Route
          path="/oil-paintings"
          element={
            <Gallery
              images={Object.entries(OIL_PAINTINGS).map(([label, image]) => ({
                label,
                image: image as string,
              }))}
            />
          }
        />
        <Route
          path="/screen-prints"
          element={
            <Gallery
              images={Object.entries(SCREEN_PRINTS).map(([label, image]) => ({
                label,
                image: image as string,
              }))}
            />
          }
        />
        <Route
          path="/watercolour-paintings"
          element={
            <Gallery
              images={Object.entries(WATERCOLOR_PAINTINGS).map(
                ([label, image]) => ({
                  label,
                  image: image as string,
                })
              )}
            />
          }
        />
        <Route path="/about" element={<About />} />
      </Routes>
    </PageFade>
  );
};

function App() {
  return (
    <>
      <ScrollToTop />
      <PageMeta />
      <Nav />
      <AnimatedRoutes />
      <Footer />
      <Analytics />
    </>
  );
}

export default App;
