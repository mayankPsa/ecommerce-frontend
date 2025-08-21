import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
} from "chart.js";
import { FetchDashboardData } from "../../redux/features/dashboard/dashbaordAction";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend
);

const DashboardWrapper = () => {
  const navigate = useNavigate();
  const dispatch: any = useDispatch();
  const { dashboard } = useSelector((state: any) => state.dashboardSlice);
  const [selectedRange, setSelectedRange] = useState("year");
  const [chartValues, setChartValues] = useState<any>([]);
  const [transportationChartValues, setTransportationChartValues] = useState<any>([]);
  const [analytics, setAnalytics] = useState<any>({
    totalCustomers: 0,
    totalCategories: 0,
    totalRevenue: 0,
    currentMonthRevenue: 0,
    lastYearRevenue: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalTransportation: 0
  });

  useEffect(() => {
    dispatch(FetchDashboardData({ range: selectedRange }));
  }, [dispatch, selectedRange]);

  useEffect(() => {
    if (dashboard.revenueChartData && dashboard.revenueChartData.length > 0) {
      setChartValues(dashboard.revenueChartData);
    }
    if(dashboard.transportationChartData) {
      setTransportationChartValues(dashboard.transportationChartData || []);
    }
    if (dashboard.revenueChartData) {
      let obj = {
        currentMonthRevenue: dashboard.currentMonthRevenue || 0,
        totalCustomers: dashboard.totalCustomers || 0,
        totalCategories: dashboard.totalCategories || 0,
        totalRevenue: dashboard.totalRevenue || 0,
        lastYearRevenue: dashboard.lastYearRevenue || 0,
        pendingOrders: dashboard.pendingOrders || 0,
        completedOrders: dashboard.completedOrders || 0,
        totalTransportation: dashboard.totalTransportation || 0,
      };
      setAnalytics(obj);
    }
  }, [dashboard]);

  const getFilteredChartValues = () => {
    if (!chartValues || chartValues.length === 0) return [];
    const now = new Date();
    return chartValues.filter((item) => {
      const itemDate = new Date(item.date); // Use .date not .label
      const diffInMs = now.getTime() - itemDate.getTime();
      const diffInDays = diffInMs / (1000 * 60 * 60 * 24);
      switch (selectedRange) {
        case "week":
          return diffInDays <= 7;
        case "month":
          return diffInDays <= 30;
        case "6-month":
          return diffInDays <= 183;
        case "year":
          return diffInDays <= 365;
        case "all":
        default:
          return true;
      }
    });
  };
  
  const getFilteredTransportationValues = () => {
    if (!transportationChartValues || transportationChartValues.length === 0) return [];
    const now = new Date();
    return transportationChartValues.filter((item) => {
      const itemDate = new Date(item.date); // Use .date not .label
      const diffInMs = now.getTime() - itemDate.getTime();
      const diffInDays = diffInMs / (1000 * 60 * 60 * 24);
      switch (selectedRange) {
        case "week":
          return diffInDays <= 7;
        case "month":
          return diffInDays <= 30;
        case "6-month":
          return diffInDays <= 183;
        case "year":
          return diffInDays <= 365;
        case "all":
        default:
          return true;
      }
    });
  };
  
  const filteredChart = getFilteredChartValues();
  const filteredTransportationChart = getFilteredTransportationValues();

  const chartData = {
    labels: chartValues.map((d) => d.label),
    datasets: [
      {
        label: "Total Revenue (₱)",
        data: chartValues.map((d) => d.value),
        borderColor: "#38bdf8",
        backgroundColor: "rgba(56, 189, 248, 0.2)",
        tension: 0.3,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  const transportationChartData = {
    labels: transportationChartValues.map((d) => d.label),
    datasets: [
      {
        label: "Transportation Revenue (₱)",
        data: transportationChartValues.map((d) => d.value),
        borderColor: "#4ade80",
        backgroundColor: "rgba(74, 222, 128, 0.2)",
        tension: 0.3,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  const formatCurrency = (value: number) => `₱${value.toLocaleString()}`;

  return (
    <div className="bg-white p-4  shadow-md">
      <h2 className="text-xl font-semibold mb-6">Revenue Summary</h2>

      {/* Metric Boxes */}
      <div className="d-flex colored-block gap-3 justify-content-between flex-wrap mb-4">
        <div className="bg-primary text-white p-4  shadow-sm w-33">
          <p className="text-sm">Total Active Customers</p>
          <h2 className="font-35">{analytics.totalCustomers}</h2>
        </div>
        <div className="bg-success text-white p-4  shadow-sm w-33">
          <p className="text-sm">Total Services</p>
          <h2 className="font-35">{analytics.totalCategories}</h2>
        </div>
        <div className="bg-warning text-white p-4  shadow-sm w-33">
          <p className="text-sm">Total Revenue</p>
          <h2 className="font-35">{formatCurrency(analytics.totalRevenue)}</h2>
        </div>
        <div className="bg-info text-white p-4  shadow-sm w-33">
          <p className="text-sm">Current Month Revenue</p>
          <h2 className="font-35">{formatCurrency(analytics.currentMonthRevenue)}</h2>
        </div>
        <div className="bg-danger text-white p-4  shadow-sm w-33">
          <p className="text-sm">Last Year Revenue</p>
          <h2 className="font-35">{formatCurrency(analytics.lastYearRevenue)}</h2>
        </div>
        <div className="text-bg-secondary text-white p-4 shadow-sm w-33">
          <p className="text-sm">Pending Order</p>
          <h2 className="font-35">{analytics.pendingOrders}</h2>
        </div>
        <div className="twoBlock text-bg-black bg-dark text-white p-4 shadow-sm">
          <p className="text-sm">Completed Order</p>
          <h2 className="font-35">{analytics.completedOrders}</h2>
        </div>
        <div className="twoBlock text-bg-purple text-white p-4 shadow-sm">
          <p className="text-sm">Transportation Fee</p>
          <h2 className="font-35">{formatCurrency(analytics.totalTransportation)}</h2>
        </div>
      </div>

      <div className="mb-4 filterWrapper">
          <label className="me-2 font-semibold">Filter By:</label>
          <select
            value={selectedRange}
            onChange={(e) => setSelectedRange(e.target.value)}
            className="p-2 border rounded form-control"
          >
            <option value="week">Week</option>
            <option value="month">Month</option>
            <option value="6-month">6-Month</option>
            <option value="year">Year</option>
            <option value="all">All</option>
          </select>
        </div>

      {/* Revenue Chart */}
      <div className="row">
      <div className="col-6">
      <div className="h-60">
        <h2 className="text-lg font-semibold ">Total Revenue</h2>
        <Line data={chartData}/>
      </div>
      </div>
      <div className="col-6">
      <div className="h-60">
        <h2 className="text-lg font-semibold">Transportation Revenue</h2>
        <Line data={transportationChartData} />
      </div>
      </div>
      </div>
     

      {/* Transportation Revenue Chart */}
      
    </div>
  );
};

export default DashboardWrapper;
