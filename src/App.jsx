import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gradient-to-b from-indigo-700 to-purple-700 text-white p-6 fixed shadow-2xl">

      <h1 className="text-4xl font-extrabold mb-12">
        EduNova
      </h1>

      <div className="flex flex-col gap-5 text-lg">

        <Link to="/dashboard" className="hover:bg-white/20 p-3 rounded-xl transition">
          Dashboard
        </Link>

        <Link to="/courses" className="hover:bg-white/20 p-3 rounded-xl transition">
          Courses
        </Link>

        <Link to="/assignments" className="hover:bg-white/20 p-3 rounded-xl transition">
          Assignments
        </Link>

        <Link to="/profile" className="hover:bg-white/20 p-3 rounded-xl transition">
          Profile
        </Link>

        <Link to="/old-ui" className="hover:bg-white/20 p-3 rounded-xl transition">
          Old UI
        </Link>

      </div>
    </div>
  );
}

function Login() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-100 to-purple-200">

      <div className="bg-white/80 backdrop-blur-lg p-10 rounded-3xl shadow-2xl w-96">

        <h1 className="text-5xl font-extrabold text-center text-indigo-700 mb-8">
          EduNova
        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full border border-gray-300 p-4 rounded-xl mb-5"
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full border border-gray-300 p-4 rounded-xl mb-6"
        />

        <Link to="/dashboard">
          <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 rounded-xl font-bold text-lg">
            Login
          </button>
        </Link>

      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-100 to-indigo-100">

      <Sidebar />

      <div className="ml-64 p-10 w-full">

        {/* TOP HERO */}

        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-10 rounded-3xl shadow-xl mb-10">

          <h1 className="text-5xl font-extrabold">
            Welcome Back 👋
          </h1>

          <p className="mt-3 text-lg">
            Track your academic progress and assignments.
          </p>

        </div>

        {/* STUDENT INFO */}

        <div className="grid grid-cols-3 gap-8 mb-10">

          <div className="bg-white p-6 rounded-3xl shadow-lg">

            <h2 className="text-2xl font-bold mb-5 text-indigo-700">
              Student Details
            </h2>

            <div className="space-y-3 text-gray-700">

              <p><strong>Name:</strong> Rahul Sharma</p>
              <p><strong>Course:</strong> BCA</p>
              <p><strong>Semester:</strong> 6th Semester</p>
              <p><strong>Roll No:</strong> BCA2026102</p>

            </div>

          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg">

            <h2 className="text-2xl font-bold mb-5 text-purple-700">
              Contact Information
            </h2>

            <div className="space-y-3 text-gray-700">

              <p><strong>Email:</strong> rahul@email.com</p>
              <p><strong>Phone:</strong> +91 9876543210</p>
              <p><strong>Address:</strong> Delhi, India</p>

            </div>

          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg">

            <h2 className="text-2xl font-bold mb-5 text-pink-600">
              Current Semester
            </h2>

            <div className="space-y-3 text-gray-700">

              <p>Web Development</p>
              <p>UI/UX Design</p>
              <p>Cloud Computing</p>
              <p>Database Systems</p>

            </div>

          </div>

        </div>

        {/* STATS */}

        <div className="grid grid-cols-4 gap-6 mb-12">

          <div className="bg-indigo-50 p-6 rounded-3xl shadow-lg">
            <h3 className="text-xl font-bold">
              SGPA
            </h3>

            <p className="text-4xl font-extrabold mt-4 text-indigo-700">
              8.4
            </p>
          </div>

          <div className="bg-purple-50 p-6 rounded-3xl shadow-lg">
            <h3 className="text-xl font-bold">
              Attendance
            </h3>

            <p className="text-4xl font-extrabold mt-4 text-purple-700">
              91%
            </p>
          </div>

          <div className="bg-pink-50 p-6 rounded-3xl shadow-lg">
            <h3 className="text-xl font-bold">
              Assignments
            </h3>

            <p className="text-4xl font-extrabold mt-4 text-pink-600">
              12/14
            </p>
          </div>

          <div className="bg-green-50 p-6 rounded-3xl shadow-lg">
            <h3 className="text-xl font-bold">
              Projects
            </h3>

            <p className="text-4xl font-extrabold mt-4 text-green-700">
              4
            </p>
          </div>

        </div>

        {/* COURSE PROGRESS */}

        <h2 className="text-3xl font-bold mb-8 text-gray-800">
          Course Progress
        </h2>

        <div className="grid grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">

            <h3 className="text-2xl font-bold mb-4">
              Web Development
            </h3>

            <div className="w-full bg-gray-200 rounded-full h-4">
              <div className="bg-indigo-600 h-4 rounded-full w-[75%]"></div>
            </div>

            <p className="mt-4 text-gray-600">
              Progress: 75%
            </p>

          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">

            <h3 className="text-2xl font-bold mb-4">
              UI/UX Design
            </h3>

            <div className="w-full bg-gray-200 rounded-full h-4">
              <div className="bg-purple-600 h-4 rounded-full w-[60%]"></div>
            </div>

            <p className="mt-4 text-gray-600">
              Progress: 60%
            </p>

          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">

            <h3 className="text-2xl font-bold mb-4">
              Database Systems
            </h3>

            <div className="w-full bg-gray-200 rounded-full h-4">
              <div className="bg-pink-500 h-4 rounded-full w-[80%]"></div>
            </div>

            <p className="mt-4 text-gray-600">
              Progress: 80%
            </p>

          </div>

        </div>

        {/* RESULTS */}

        <div className="mt-12 bg-white p-8 rounded-3xl shadow-lg">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-3xl font-bold">
              Semester Results
            </h2>

            <span className="bg-green-100 text-green-700 px-5 py-2 rounded-full font-semibold">
              Passed
            </span>

          </div>

          <table className="w-full">

            <thead>

              <tr className="text-left border-b">

                <th className="py-3">Subject</th>
                <th className="py-3">Marks</th>
                <th className="py-3">Grade</th>

              </tr>

            </thead>

            <tbody>

              <tr className="border-b">
                <td className="py-4">Web Development</td>
                <td>88</td>
                <td>A</td>
              </tr>

              <tr className="border-b">
                <td className="py-4">UI/UX Design</td>
                <td>82</td>
                <td>A</td>
              </tr>

              <tr className="border-b">
                <td className="py-4">Cloud Computing</td>
                <td>79</td>
                <td>B+</td>
              </tr>

              <tr>
                <td className="py-4">Database Systems</td>
                <td>91</td>
                <td>A+</td>
              </tr>

            </tbody>

          </table>

        </div>

        {/* TASKS */}

        <div className="mt-12 bg-white p-8 rounded-3xl shadow-lg">

          <h2 className="text-3xl font-bold mb-6">
            Upcoming Tasks
          </h2>

          <div className="space-y-5">

            <div className="flex justify-between bg-indigo-50 p-5 rounded-2xl">
              <span>UI Case Study Submission</span>
              <span className="font-bold text-red-500">
                Due Tomorrow
              </span>
            </div>

            <div className="flex justify-between bg-purple-50 p-5 rounded-2xl">
              <span>React Dashboard Design</span>
              <span className="font-bold text-orange-500">
                2 Days Left
              </span>
            </div>

            <div className="flex justify-between bg-pink-50 p-5 rounded-2xl">
              <span>Database Quiz</span>
              <span className="font-bold text-green-600">
                Completed
              </span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
function Courses() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-100 to-indigo-100">

      <Sidebar />

      <div className="ml-64 p-10 w-full">

        {/* TOP SECTION */}

        <div className="flex justify-between items-center mb-10">

          <div>
            <h1 className="text-5xl font-extrabold text-gray-800">
              Courses
            </h1>

            <p className="mt-3 text-gray-500 text-lg">
              Track your enrolled courses and progress.
            </p>
          </div>

          <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-2xl shadow-lg">
            Explore More
          </button>

        </div>

        {/* COURSE CARDS */}

        <div className="grid grid-cols-3 gap-8">

          {/* CARD 1 */}

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

            <div className="flex justify-between items-center mb-5">

              <h2 className="text-2xl font-bold">
                MERN Stack
              </h2>

              <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm">
                Active
              </span>

            </div>

            <p className="text-gray-600 mb-6">
              Learn MongoDB, Express, React and Node.js with modern projects.
            </p>

            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-indigo-600 h-3 rounded-full w-[75%]"></div>
            </div>

            <div className="flex justify-between mt-4 text-sm text-gray-500">
              <span>75% Completed</span>
              <span>24 Lessons</span>
            </div>

          </div>

          {/* CARD 2 */}

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

            <div className="flex justify-between items-center mb-5">

              <h2 className="text-2xl font-bold">
                UI/UX Design
              </h2>

              <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm">
                Ongoing
              </span>

            </div>

            <p className="text-gray-600 mb-6">
              Learn wireframes, prototypes and modern user experience principles.
            </p>

            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-purple-600 h-3 rounded-full w-[60%]"></div>
            </div>

            <div className="flex justify-between mt-4 text-sm text-gray-500">
              <span>60% Completed</span>
              <span>18 Lessons</span>
            </div>

          </div>

          {/* CARD 3 */}

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

            <div className="flex justify-between items-center mb-5">

              <h2 className="text-2xl font-bold">
                Cloud Computing
              </h2>

              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm">
                New
              </span>

            </div>

            <p className="text-gray-600 mb-6">
              Understand deployment, scalability and cloud infrastructure basics.
            </p>

            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-pink-500 h-3 rounded-full w-[35%]"></div>
            </div>

            <div className="flex justify-between mt-4 text-sm text-gray-500">
              <span>35% Completed</span>
              <span>10 Lessons</span>
            </div>

          </div>

        </div>

        {/* RECENT ACTIVITY */}

        <div className="mt-12 bg-white p-8 rounded-3xl shadow-lg">

          <h2 className="text-3xl font-bold mb-6">
            Recent Activity
          </h2>

          <div className="space-y-5">

            <div className="flex justify-between bg-indigo-50 p-5 rounded-2xl">
              <span>Completed React Hooks Module</span>
              <span className="text-indigo-700 font-bold">
                Today
              </span>
            </div>

            <div className="flex justify-between bg-purple-50 p-5 rounded-2xl">
              <span>Submitted UI Case Study</span>
              <span className="text-purple-700 font-bold">
                Yesterday
              </span>
            </div>

            <div className="flex justify-between bg-pink-50 p-5 rounded-2xl">
              <span>Started Cloud Deployment Basics</span>
              <span className="text-pink-700 font-bold">
                2 Days Ago
              </span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

function Assignments() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-100 to-indigo-100">

      <Sidebar />

      <div className="ml-64 p-10 w-full">

        {/* TOP SECTION */}

        <div className="flex justify-between items-center mb-10">

          <div>

            <h1 className="text-5xl font-extrabold">
              Assignments
            </h1>

            <p className="mt-3 text-gray-500 text-lg">
              Manage pending tasks and submissions.
            </p>

          </div>

          <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-2xl shadow-lg">
            Submit Work
          </button>

        </div>

        {/* ASSIGNMENT CARDS */}

        <div className="space-y-8">

          {/* CARD 1 */}

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300">

            <div className="flex justify-between items-center">

              <div>

                <h2 className="text-3xl font-bold">
                  UI Redesign Project
                </h2>

                <p className="mt-3 text-gray-600">
                  Redesign an outdated college learning platform using modern UI/UX principles.
                </p>

              </div>

              <span className="bg-red-100 text-red-700 px-5 py-2 rounded-full font-semibold">
                Urgent
              </span>

            </div>

            <div className="grid grid-cols-3 gap-6 mt-8">

              <div className="bg-indigo-50 p-5 rounded-2xl">
                <p className="text-gray-500">
                  Due Date
                </p>

                <h3 className="text-xl font-bold mt-2">
                  15 May 2026
                </h3>
              </div>

              <div className="bg-purple-50 p-5 rounded-2xl">
                <p className="text-gray-500">
                  Subject
                </p>

                <h3 className="text-xl font-bold mt-2">
                  UI/UX Design
                </h3>
              </div>

              <div className="bg-pink-50 p-5 rounded-2xl">
                <p className="text-gray-500">
                  Marks
                </p>

                <h3 className="text-xl font-bold mt-2">
                  30 Marks
                </h3>
              </div>

            </div>

          </div>

          {/* CARD 2 */}

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300">

            <div className="flex justify-between items-center">

              <div>

                <h2 className="text-3xl font-bold">
                  React Components
                </h2>

                <p className="mt-3 text-gray-600">
                  Build reusable React components for dashboards and cards.
                </p>

              </div>

              <span className="bg-yellow-100 text-yellow-700 px-5 py-2 rounded-full font-semibold">
                Pending
              </span>

            </div>

            <div className="grid grid-cols-3 gap-6 mt-8">

              <div className="bg-indigo-50 p-5 rounded-2xl">
                <p className="text-gray-500">
                  Due Date
                </p>

                <h3 className="text-xl font-bold mt-2">
                  18 May 2026
                </h3>
              </div>

              <div className="bg-purple-50 p-5 rounded-2xl">
                <p className="text-gray-500">
                  Subject
                </p>

                <h3 className="text-xl font-bold mt-2">
                  Web Development
                </h3>
              </div>

              <div className="bg-pink-50 p-5 rounded-2xl">
                <p className="text-gray-500">
                  Marks
                </p>

                <h3 className="text-xl font-bold mt-2">
                  20 Marks
                </h3>
              </div>

            </div>

          </div>

          {/* CARD 3 */}

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300">

            <div className="flex justify-between items-center">

              <div>

                <h2 className="text-3xl font-bold">
                  Database Quiz
                </h2>

                <p className="mt-3 text-gray-600">
                  MCQ assessment based on DBMS fundamentals and SQL queries.
                </p>

              </div>

              <span className="bg-green-100 text-green-700 px-5 py-2 rounded-full font-semibold">
                Completed
              </span>

            </div>

            <div className="grid grid-cols-3 gap-6 mt-8">

              <div className="bg-indigo-50 p-5 rounded-2xl">
                <p className="text-gray-500">
                  Status
                </p>

                <h3 className="text-xl font-bold mt-2">
                  Submitted
                </h3>
              </div>

              <div className="bg-purple-50 p-5 rounded-2xl">
                <p className="text-gray-500">
                  Subject
                </p>

                <h3 className="text-xl font-bold mt-2">
                  Database Systems
                </h3>
              </div>

              <div className="bg-pink-50 p-5 rounded-2xl">
                <p className="text-gray-500">
                  Score
                </p>

                <h3 className="text-xl font-bold mt-2">
                  18/20
                </h3>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
function Profile() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-100 to-indigo-100">

      <Sidebar />

      <div className="ml-64 p-10 w-full flex justify-center items-center">

        <div className="bg-white p-10 rounded-3xl shadow-2xl w-[500px]">

          <div className="flex flex-col items-center">

            <div className="w-32 h-32 bg-indigo-600 rounded-full mb-6"></div>

            <h1 className="text-4xl font-extrabold mb-6">
              Student Profile
            </h1>

          </div>

          <div className="space-y-4 text-lg">

            <p><strong>Name:</strong> Rahul Sharma</p>
            <p><strong>Course:</strong> BCA</p>
            <p><strong>Email:</strong> rahul@email.com</p>
            <p><strong>Address:</strong> Delhi, India</p>
            <p><strong>Semester:</strong> 6th Semester</p>

          </div>

          <button className="mt-8 w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 rounded-xl font-bold">
            Edit Profile
          </button>

        </div>

      </div>
    </div>
  );
}
function OldUI() {
  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
        background: "#dcdcdc",
        minHeight: "100vh"
      }}
    >

      <h1
        style={{
          background: "darkblue",
          color: "white",
          padding: "15px",
          textAlign: "center"
        }}
      >
        OLD COLLEGE PORTAL DESIGN
      </h1>

      <div
        style={{
          background: "white",
          padding: "20px",
          marginTop: "20px",
          border: "2px solid gray"
        }}
      >

        <h2>Student Information</h2>

        <p>Name: Rahul Sharma</p>
        <p>Course: BCA</p>
        <p>Semester: 6th Semester</p>
        <p>Email: rahul@email.com</p>

      </div>

      <div
        style={{
          background: "white",
          padding: "20px",
          marginTop: "20px",
          border: "2px solid gray"
        }}
      >

        <h2>Course Status</h2>

        <table
          border="1"
          cellPadding="10"
          width="100%"
          style={{
            borderCollapse: "collapse",
            marginTop: "10px"
          }}
        >

          <tr style={{ background: "#bcbcbc" }}>
            <th>Course</th>
            <th>Status</th>
            <th>Progress</th>
          </tr>

          <tr>
            <td>Web Development</td>
            <td>Completed</td>
            <td>75%</td>
          </tr>

          <tr>
            <td>UI Design</td>
            <td>Pending</td>
            <td>40%</td>
          </tr>

          <tr>
            <td>Cloud Computing</td>
            <td>Ongoing</td>
            <td>30%</td>
          </tr>

        </table>

      </div>

      <div
        style={{
          background: "white",
          padding: "20px",
          marginTop: "20px",
          border: "2px solid gray"
        }}
      >

        <h2>Assignments</h2>

        <ul>
          <li>UI Redesign Project</li>
          <li>React Components Assignment</li>
          <li>Database Quiz</li>
        </ul>

        <button
          style={{
            marginTop: "15px",
            padding: "10px 20px",
            background: "gray",
            color: "white",
            border: "none"
          }}
        >
          Submit Assignment
        </button>

      </div>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/old-ui" element={<OldUI />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;