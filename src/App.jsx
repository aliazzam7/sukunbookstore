import Navbar from "./components/layout/Navbar/Navbar";
import Footer from "./components/layout/Footer/Footer";
import ScrollManager from "./components/layout/ScrollManager/ScrollManager";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <>
      <ScrollManager />
      <Navbar />
      <AppRoutes />
      <Footer />
    </>
  );
}

export default App;