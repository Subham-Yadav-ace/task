import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import Layout from "../layout/Layout";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Welcome, {user?.email}!
          </h1>

          <div className="flex items-center space-x-2 mb-6">
            <span className="text-gray-600">Role:</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-semibold">
              {user?.role}
            </span>
          </div>

          <div className="border-t pt-6">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">
              Quick Actions
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Link
                to="/tasks"
                className="block p-6 bg-blue-50 hover:bg-blue-100 rounded-lg transition border-2 border-blue-200"
              >
                <h3 className="text-xl font-bold text-blue-600 mb-2">
                  📋 Manage Tasks
                </h3>
                <p className="text-gray-600">
                  View, create, edit, and delete your tasks
                </p>
              </Link>

              <div className="p-6 bg-green-50 rounded-lg border-2 border-green-200">
                <h3 className="text-xl font-bold text-green-600 mb-2">
                  ✓ Task Statistics
                </h3>
                <p className="text-gray-600">
                  Track your productivity and progress
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              API Information
            </h3>
            <p className="text-sm text-gray-600">
              This application uses JWT authentication with role-based access
              control.
              {user?.role === "admin" &&
                " As an admin, you can view and manage all tasks."}
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
