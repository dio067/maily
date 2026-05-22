import { BrowserRouter, Routes, Route } from "react-router-dom";
import Examination from "./Examination";
import Header from "./Header";
import Landing from "./Landing";
import Dashboard from "./Dashboard";
import { useFetchUserQuery } from "../store";

export default function App() {
  useFetchUserQuery(undefined);
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Landing />}></Route>
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/examinations' element={<Examination />} />
      </Routes>
    </BrowserRouter>
  );
}
