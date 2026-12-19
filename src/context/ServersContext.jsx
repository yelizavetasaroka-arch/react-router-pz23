import { createContext, useContext, useState } from "react";
import { serversData } from "../data/servers";

const ServersContext = createContext(null);

export function resolveStatusKey(cpu) {
  if (cpu >= 85) return "critical";
  if (cpu >= 70) return "warning";
  return "active";
}

export function getStatusLabel(status, t) {
  if (status === "critical") return t.statusCritical;
  if (status === "warning") return t.statusWarning;
  return t.statusActive;
}

export function ServersProvider({ children }) {
  const [servers, setServers] = useState(() =>
    serversData.map((server) => ({
      ...server,
      status: resolveStatusKey(Number(server.cpu || 0)),
      metricsHistory: [
        {
          id: `${server.id}-init`,
          timestampKey: "initial",
          timestamp: null,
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
    const status = resolveStatusKey(nextCpu);

    const timeLabel = new Date().toLocaleTimeString([], {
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
    const status = resolveStatusKey(nextCpu);

    const newId = `srv-${Date.now()}`;
    const timeLabel = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    const created = {
      id: newId,
      name: name.trim(),
      ip: ip.trim(),
      os: os.trim(),
      region: region.trim(),
      cpu: nextCpu,
      ram: nextRam,
      disk: nextDisk,
      networkKbps: nextNet,
      status,
      metricsHistory: [
        {
          id: `${newId}-init`,
          timestamp: timeLabel,
          cpu: nextCpu,
          ram: nextRam,
          disk: nextDisk,
          networkKbps: nextNet,
        },
      ],
    };

    setServers((prev) => [created, ...prev]);
    return created;
  };

  const updateServer = (serverId, patch) => {
    setServers((prev) =>
      prev.map((server) => {
        if (server.id !== serverId) return server;
        const nextCpu =
          patch.cpu !== undefined ? Number(patch.cpu) : server.cpu;
        return {
          ...server,
          ...patch,
          cpu: nextCpu,
          ram: patch.ram !== undefined ? Number(patch.ram) : server.ram,
          disk: patch.disk !== undefined ? Number(patch.disk) : server.disk,
          networkKbps:
            patch.networkKbps !== undefined
              ? Number(patch.networkKbps)
              : server.networkKbps,
          status: resolveStatusKey(nextCpu),
        };
      })
    );
  };

  const deleteServer = (serverId) => {
    setServers((prev) => prev.filter((server) => server.id !== serverId));
  };

  return (
    <ServersContext.Provider
      value={{
        servers,
        addMetric,
        addServer,
        updateServer,
        deleteServer,
      }}
    >
      {children}
    </ServersContext.Provider>
  );
}

export function useServers() {
  const ctx = useContext(ServersContext);
  if (!ctx) {
    throw new Error("useServers must be used inside ServersProvider");
  }
  return ctx;
}