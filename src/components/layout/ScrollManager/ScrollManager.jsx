import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollManager() {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash, key]);

  return null;
}

export default ScrollManager;