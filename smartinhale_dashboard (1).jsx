import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  // Sample state values
  const [adherence, setAdherence] = useState(50);
  const [todayDoses, setTodayDoses] = useState(1);
  const [lastEvent, setLastEvent] = useState("2025-09-26 10:35:17 AM");
  const [puffsLeft, setPuffsLeft] = useState(180); // Example: inhaler has 200 puffs total
  const [techniqueInsights, setTechniqueInsights] = useState({
    notShaken: 1,
    weakInhale: 1,
    orientationIssues: 1,
  });
  const [alertMessage, setAlertMessage] = useState("");

  // Weekly overview mock data
  const data = [
    { date: "2025-09-26", correct: 1, wrong: 0 },
  ];

  // Simulate usage
  const handleUseInhaler = () => {
    if (puffsLeft > 0) {
      const newPuffsLeft = puffsLeft - 1;
      setPuffsLeft(newPuffsLeft);
      setTodayDoses(todayDoses + 1);
      setAdherence(Math.min(100, adherence + 10));
      setLastEvent(new Date().toLocaleString());

      // Alerts for technique
      if (techniqueInsights.notShaken > 0) {
        setAlertMessage("⚠️ Reminder: Inhaler was not shaken before use!");
      } else if (techniqueInsights.weakInhale > 0) {
        setAlertMessage("⚠️ Reminder: Weak inhale detected!");
      } else if (techniqueInsights.orientationIssues > 0) {
        setAlertMessage("⚠️ Reminder: Orientation issue detected!");
      } else {
        setAlertMessage("");
      }

      // Low puffs notification
      if (newPuffsLeft <= 30) {
        setAlertMessage(
          "🔔 You have reached usage of 170 puffs. Your inhaler will get over in ~2 days. Please order a new one."
        );
      }
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">SmartInhale — Dashboard</h1>

      {alertMessage && (
        <div className="p-3 bg-yellow-200 text-yellow-800 rounded-md">
          {alertMessage}
        </div>
      )}

      {/* Top section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="shadow-md">
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold">Adherence</h2>
            <p className="text-3xl font-bold">{adherence}%</p>
            <p className="text-sm text-gray-500">Today's doses: {todayDoses}</p>
            <p className="text-xs text-gray-400 mt-2">
              Last Event: {lastEvent} <br />
              Status: idle
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardContent className="p-4 flex flex-col justify-between">
            <h2 className="text-lg font-semibold">Device</h2>
            <p className="text-gray-500">No device</p>
            <p className="text-xs text-gray-400">idle</p>
            <Button variant="destructive" className="mt-2">Disconnect</Button>
          </CardContent>
        </Card>
      </div>

      {/* Weekly overview */}
      <Card className="shadow-md">
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold">Weekly Overview</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data}>
              <Line type="monotone" dataKey="correct" stroke="green" />
              <Line type="monotone" dataKey="wrong" stroke="red" />
              <CartesianGrid stroke="#ccc" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Insights and Puffs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="shadow-md">
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold">Technique Insights</h2>
            <ul className="text-sm text-gray-600 mt-2 space-y-1">
              <li>Not shaken: {techniqueInsights.notShaken}</li>
              <li>Weak inhale: {techniqueInsights.weakInhale}</li>
              <li>Orientation issues: {techniqueInsights.orientationIssues}</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold">Puffs Left</h2>
            <p className="text-2xl font-bold">{puffsLeft}</p>
            <p className="text-sm text-gray-500">out of 200 total</p>
            <Button onClick={handleUseInhaler} className="mt-3">Use Inhaler</Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <Card className="shadow-md">
        <CardContent className="p-4 flex gap-4">
          <Button variant="outline">Clear Events</Button>
          <Button variant="outline">Inject Test Event</Button>
        </CardContent>
      </Card>
    </div>
  );
}
