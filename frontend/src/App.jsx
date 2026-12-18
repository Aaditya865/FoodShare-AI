import {useEffect,useState} from "react";
import {DemoContext} from "./demo";
import api from "./services/api";
import AppRoutes from "./routes/AppRoutes";

function App() {
  const [demo,setDemo] = useState(false);
  useEffect(() => {
    api.get("/health").then(({data}) => setDemo(data.demo === true)).catch(() => {});
  }, []);
  return <DemoContext.Provider value={demo}>
    {demo && <div className="bg-emerald-950 text-center text-white text-xs py-2 px-5">
      Temporary demo · Use fictional details only. <a className="underline font-bold" href="/login">Explore five roles</a>
    </div>}
    <AppRoutes />
  </DemoContext.Provider>;
}

export default App;