import Header from "@/components/layout/Header";
import { useState } from "react";
import Device from "@/components/layout/Device";

const initialDevices = [
  { id: 1, name: "Apple Watch Series 8", type: "Apple Watch", status: "online", lastSync: "2025-09-05 10:30" },
  { id: 2, name: "Fitbit Charge 5", type: "Fitbit", status: "offline", lastSync: "2025-09-04 22:10" }
];

const Devices = () => {
  const [devices, setDevices] = useState(initialDevices);
  const [newDevice, setNewDevice] = useState({ name: "", type: "" });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newDevice.name && newDevice.type) {
      setDevices([
        ...devices,
        {
          id: Date.now(),
          name: newDevice.name,
          type: newDevice.type,
          status: "offline",
          lastSync: "-"
        }
      ]);
      setNewDevice({ name: "", type: "" });
    }
  };

  const handleRemove = (id: number) => {
    setDevices(devices.filter((d) => d.id !== id));
  };

  const handleRefresh = (id: number) => {
    setDevices(devices.map((d) =>
      d.id === id ? { ...d, status: "online", lastSync: new Date().toISOString().slice(0, 16).replace("T", " ") } : d
    ));
  };

  return (
    <div className="min-h-screen bg-background flex">
  <Header />
      <main className="flex-1 ml-64 bg-blue-100 container mx-auto px-4 py-8">
        <Device />
      </main>
    </div>
  );
};

export default Devices;
