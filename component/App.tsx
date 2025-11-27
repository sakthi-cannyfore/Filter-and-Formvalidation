import "./App.css";
import Slidebar from "./components/Slidebar";
import ProductsFilter from "./components/ProductsFilter";
import {
  Route,
  BrowserRouter as Router,
  Routes,
  useLocation,
} from "react-router-dom";
// import ZForm from "./components/zodValidation/ZForm";
import ZodFormValidation from "./components/ZodFormValidation";

function Layout() {
  const location = useLocation();

  const ishide = location.pathname === "/zform";

  return (
    <div className="flex h-screen">
      {!ishide && <Slidebar />}

      <div className="rounded w-full flex justify-between flex-wrap">
        <Routes>
          <Route path="/" element={<ProductsFilter />} />
          <Route path="/zform" element={<ZodFormValidation />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <Router>
        <Layout />
      </Router>
    </>
  );
}

export default App;
