import { createContext, useContext, useState } from "react";
import { serversData } from "../data/servers";

const ServersContext = createContext(null);

function resolveStatus(cpu) {
  if (cpu >= 85) {
    return { status: "critical", statusLabel: "Критическая нагрузка" };
  }
  if (cpu >= 70) {
    return { status: "warning", statusLabel: "Повышенная нагрузка" };
  }
  return { status: "active", statusLabel: "Активен" };
}

export function ServersProvider({ children }) {
  const [servers, setServers] = useState(() =>
    serversData.map((server) => ({
      ...server,
      metricsHistory: [
        {
          id: `${server.id}-init`,
          timestamp: "Исходный замер",
          cpu: server.cpu,
          ram: server.ram,
          disk: server.disk,
          networkKbps: server.networkKbps,
        },
      ],
    }))
  );

  const addMetric = ({ serverId, cpu, ram, disk, networkKbps }) => {
    const nextCpu = Number(cpu);
    const nextRam = Number(ram);
    const nextDisk = Number(disk);
    const nextNet = Number(networkKbps);
    const { status, statusLabel } = resolveStatus(nextCpu);

    const timeLabel = new Date().toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    setServers((prev) =>
      prev.map((server) => {
        if (server.id !== serverId) return server;

        const newEntry = {
          id: `${server.id}-${Date.now()}`,
          timestamp: timeLabel,
          cpu: nextCpu,
          ram: nextRam,
          disk: nextDisk,
          networkKbps: nextNet,
        };

        return {
          ...server,
          cpu: nextCpu,
          ram: nextRam,
          disk: nextDisk,
          networkKbps: nextNet,
          status,
          statusLabel,
          metricsHistory: [newEntry, ...server.metricsHistory],
        };
      })
    );
  };

  const addServer = ({ name, ip, os, region, cpu, ram, disk, networkKbps }) => {
    const nextCpu = Number(cpu);
    const nextRam = Number(ram);
    const nextDisk = Number(disk);
    const nextNet = Number(networkKbps);
    const { status, statusLabel } = resolveStatus(nextCpu);

    const newId = String(
      servers.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1
    );

    const newServer = {
      id: newId,
      name: name.trim(),
      ip: ip.trim(),
      os: os.trim() || "Ubuntu 24.04 LTS",
      region: region.trim() || "eu-central-1a",
      cpu: nextCpu,
      ram: nextRam,
      disk: nextDisk,
      networkKbps: nextNet,
      status,
      statusLabel,
      metricsHistory: [
        {
          id: `${newId}-init`,
          timestamp: "Первичный замер",
          cpu: nextCpu,
          ram: nextRam,
          disk: nextDisk,
          networkKbps: nextNet,
        },
      ],
    };

    setServers((prev) => [...prev, newServer]);
    return newServer;
  };

  const updateServer = (
    serverId,
    { name, ip, os, region, cpu, ram, disk, networkKbps }
  ) => {
    const nextCpu = Number(cpu);
    const nextRam = Number(ram);
    const nextDisk = Number(disk);
    const nextNet = Number(networkKbps);
    const { status, statusLabel } = resolveStatus(nextCpu);

    const timeLabel = new Date().toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    setServers((prev) =>
      prev.map((server) => {
        if (server.id !== serverId) return server;

        const historyEntry = {
          id: `${server.id}-${Date.now()}`,
          timestamp: `Обновлено (${timeLabel})`,
          cpu: nextCpu,
          ram: nextRam,
          disk: nextDisk,
          networkKbps: nextNet,
        };

        return {
          ...server,
          name: name.trim(),
          ip: ip.trim(),
          os: os.trim() || server.os,
          region: region.trim() || server.region,
          cpu: nextCpu,
          ram: nextRam,
          disk: nextDisk,
          networkKbps: nextNet,
          status,
          statusLabel,
          metricsHistory: [historyEntry, ...server.metricsHistory],
        };
      })
    );
  };

  const deleteServer = (serverId) => {
    setServers((prev) => prev.filter((server) => server.id !== serverId));
  };

  return (
    <ServersContext.Provider
      value={{ servers, addMetric, addServer, updateServer, deleteServer }}
    >
      {children}
    </ServersContext.Provider>
  );
}

export function useServers() {
  return useContext(ServersContext);
}