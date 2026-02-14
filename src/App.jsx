import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store";
import Layout from "./layout/layout";
import Router from "./routes/Router";
import Loader from "./components/Loader";
import NetworkStatus from "./components/NetworkStatus"; // کامپوننت جدید
import { Toaster } from "react-hot-toast";
import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <Provider store={store}>
      <BrowserRouter>
        <NetworkStatus />
        <Layout>
          <Router />
        </Layout>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
