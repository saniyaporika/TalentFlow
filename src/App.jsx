import { Routes, Route, Link } from "react-router-dom";

function Home() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-white flex items-center">
        TalentFlow 🚀
      </h1>

      <div className="mt-8 space-y-6">
        <div>
          <Link to="/jobs" className="text-2xl font-semibold text-blue-600 hover:underline">
            Jobs
          </Link>
          <p className="text-gray-400">Create, edit, archive, and manage all your job postings.</p>
        </div>

        <div>
          <Link to="/candidates" className="text-2xl font-semibold text-blue-600 hover:underline">
            Candidates
          </Link>
          <p className="text-gray-400">Track applications, move candidates across stages, and add notes.</p>
        </div>

        <div>
          <Link to="/assessments" className="text-2xl font-semibold text-blue-600 hover:underline">
            Assessments
          </Link>
          <p className="text-gray-400">Build and preview job-specific quizzes and forms for candidates.</p>
        </div>
      </div>
    </div>
  );
}

function Jobs() {
  return <h2 className="text-white text-3xl p-10">📌 Jobs Page</h2>;
}

function Candidates() {
  return <h2 className="text-white text-3xl p-10">📌 Candidates Page</h2>;
}

function Assessments() {
  return <h2 className="text-white text-3xl p-10">📌 Assessments Page</h2>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/candidates" element={<Candidates />} />
      <Route path="/assessments" element={<Assessments />} />
    </Routes>
  );
}
