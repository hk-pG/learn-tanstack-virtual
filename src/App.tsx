import { Link, Route, Routes } from "react-router";
import { Flex1 } from "./flex-1/Flex1";
import { SimpleUsage } from "./simpleUsage/SimpleUsage";

function App() {
  return (
    <main className="m-4 h-full">
      <h1 className="text-6xl font-bold">Tanstack Virtual</h1>
      <nav className="flex flex-row gap-4 mt-4 mb-8">
        <Link className="text-blue-500 border-b" to="simple-usage">
          Simple Usage
        </Link>
        <Link className="text-blue-500 border-b ml-4" to="flex-1">
          Flex1
        </Link>
      </nav>

      <div className="border-gray-100 h-full">
        <Routes>
          <Route path="simple-usage" element={<SimpleUsage />} />
          <Route path="flex-1" element={<Flex1 />} />
        </Routes>
      </div>
    </main>
  );
}

export default App;
