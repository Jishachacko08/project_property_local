// src/pages/Analytics.tsx
import React from "react";
import { BarChart3, TrendingUp, Users, DollarSign } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon }) => {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-xl p-5 flex items-center space-x-4">
      <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">{icon}</div>
      <div>
        <p className="text-gray-500 dark:text-gray-400 text-sm">{title}</p>
        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">
          {value}
        </h3>
      </div>
    </div>
  );
};

const Analytics: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Analytics Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value="1,245"
          icon={<Users className="w-6 h-6 text-blue-600" />}
        />
        <StatCard
          title="Revenue"
          value="$23,540"
          icon={<DollarSign className="w-6 h-6 text-green-600" />}
        />
        <StatCard
          title="Page Views"
          value="78.2k"
          icon={<BarChart3 className="w-6 h-6 text-purple-600" />}
        />
        <StatCard
          title="Growth"
          value="+12%"
          icon={<TrendingUp className="w-6 h-6 text-orange-600" />}
        />
      </div>

      {/* Placeholder for Graph */}
      <div className="bg-white dark:bg-gray-800 shadow rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Traffic Overview</h2>
        <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
          [Your chart library will go here]
        </div>
      </div>
    </div>
  );
};

export default Analytics;
