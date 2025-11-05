import { useEffect, useState } from "react";
import { api } from "../api/api";

export default function Marketplace() {
  const [swappable, setSwappable] = useState([]);
  const [myEvents, setMyEvents] = useState([]);
  const [offerFor, setOfferFor] = useState({}); // map: theirSlotId -> mySlotId
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      const [market, mine] = await Promise.all([api.swappable(), api.myEvents()]);
      setSwappable(market);
      setMyEvents(mine);
      setMsg("");
    } catch (e) {
      setMsg(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const requestSwap = async (theirSlotId) => {
    const mySlotId = offerFor[theirSlotId];
    if (!mySlotId) return alert("Choose your swappable slot first");
    try {
      await api.createSwap({ mySlotId, theirSlotId });
      setMsg("Swap requested!");
      // Refresh lists
      load();
    } catch (e) {
      setMsg(e.message);
    }
  };

  const mySwappable = myEvents.filter((e) => e.status === "SWAPPABLE");

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Marketplace</h1>
      {loading ? <p>Loading...</p> : msg ? <p className="text-sm text-red-600">{msg}</p> : null}

      {swappable.length === 0 ? (
        <p className="text-gray-600">No swappable slots right now.</p>
      ) : (
        <div className="space-y-3">
          {swappable.map((s) => (
            <div key={s._id} className="bg-white p-4 rounded shadow flex items-center justify-between gap-3">
              <div>
                <div className="font-semibold">{s.title}</div>
                <div className="text-sm text-gray-600">
                  {new Date(s.startTime).toLocaleString()} → {new Date(s.endTime).toLocaleString()}
                </div>
                <div className="text-xs text-gray-500">Owner: {s.owner?.name || s.owner?.email}</div>
              </div>
              <div className="flex items-center gap-2">
                <select
                  className="border rounded p-2"
                  value={offerFor[s._id] || ""}
                  onChange={(e) => setOfferFor((prev) => ({ ...prev, [s._id]: e.target.value }))}
                >
                  <option value="">Choose your swappable slot</option>
                  {mySwappable.map((me) => (
                    <option key={me._id} value={me._id}>{me.title}</option>
                  ))}
                </select>
                <button className="px-3 py-1 border rounded" onClick={() => requestSwap(s._id)}>
                  Request Swap
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
