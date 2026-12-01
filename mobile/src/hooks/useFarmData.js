import { useCallback, useEffect, useState } from "react";
import { farmApi } from "../api/client";
import { REFRESH_INTERVAL_MS } from "../config";
import { demoAlerts, demoOverview, demoReadings } from "../data/demoData";

export function useFarmData() {
  const [overview, setOverview] = useState(demoOverview);
  const [readings, setReadings] = useState(demoReadings);
  const [alerts, setAlerts] = useState(demoAlerts);
  const [connected, setConnected] = useState(false);
  const [usingDemoData, setUsingDemoData] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  const refresh = useCallback(async (showRefresh = false) => {
    if (showRefresh) setRefreshing(true);
    try {
      const results = await Promise.all([
        farmApi.getOverview(),
        farmApi.getReadings(),
        farmApi.getAlerts()
      ]);
      setOverview(results[0]);
      setReadings(results[1] || []);
      setAlerts(results[2] || []);
      setConnected(true);
      setUsingDemoData(false);
      setError("");
      setLastUpdated(new Date());
    } catch (requestError) {
      setConnected(false);
      setUsingDemoData(true);
      setError(requestError.message || "Không thể kết nối Backend.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    refresh(false);
    const timer = setInterval(() => refresh(false), REFRESH_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [refresh]);

  const sendControl = useCallback(async (payload) => {
    const result = await farmApi.controlDevice(payload);
    await refresh(false);
    return result;
  }, [refresh]);

  const acknowledge = useCallback(async (alertId) => {
    const result = await farmApi.acknowledgeAlert(alertId);
    await refresh(false);
    return result;
  }, [refresh]);

  return {
    overview,
    readings,
    alerts,
    connected,
    usingDemoData,
    error,
    loading,
    refreshing,
    lastUpdated,
    refresh,
    sendControl,
    acknowledge
  };
}
