// src/pages/Requests.jsx
import { getSocket } from "../lib/socket";
import { useEffect, useState } from "react";
import { api } from "../api/api";
import { useToast } from "../components/ToastProvider";

export default function Requests() {
  const { push } = useToast();
  const [loading, setLoading] = useState(true);
  const [incoming, setIncoming] = useState([]);
  const [outgoing, setOutgoing] = useState([]);
  const [err, setErr] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      const data = await api.requests();
      setIncoming(data.incoming || []);
      setOutgoing(data.outgoing || []);
      setErr("");
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const respond = async (id, accept) => {
    try {
      await api.respondSwap(id, accept);
      push(accept ? "Swap accepted" : "Swap rejected");
      load();
    } catch (e) {
      push(e.message);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <section>
        <h1 className="text-2xl font-bold mb-3">Incoming Requests</h1>
        {loading ? (
          <p>Loading...</p>
        ) : err ? (
          <p className="text-red-600">{err}</p>
        ) : incoming.length === 0 ? (
          <p className="text-gray-600">No incoming requests.</p>
        ) : (
          <div className="space-y-3">
            {incoming.map((r) => (
              <div key={r._id} className="bg-white p-4 rounded shadow flex justify-between gap-3">
                <div>
                  <div className="font-medium">
                    {r.requester?.name || r.requester?.email} wants to swap
                  </div>
                  <div className="text-sm text-gray-600">
                    Their: <b>{r.mySlot?.title}</b> ↔ Yours: <b>{r.theirSlot?.title}</b>
                  </div>
                  <div className="text-xs mt-1">Status: {r.status}</div>
                </div>
                <div className="flex items-center gap-2">
                  {r.status === "PENDING" ? (
                    <>
                      <button
                        className="px-3 py-1 border rounded"
                        onClick={() => respond(r._id, true)}
                      >
                        Accept
                      </button>
                      <button
                        className="px-3 py-1 border rounded"
                        onClick={() => respond(r._id, false)}
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <span className="text-xs">Processed</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h1 className="text-2xl font-bold mb-3">Outgoing Requests</h1>
        {loading ? (
          <p>Loading...</p>
        ) : err ? (
          <p className="text-red-600">{err}</p>
        ) : outgoing.length === 0 ? (
          <p className="text-gray-600">No outgoing requests.</p>
        ) : (
          <div className="space-y-3">
            {outgoing.map((r) => (
              <div key={r._id} className="bg-white p-4 rounded shadow flex justify-between gap-3">
                <div>
                  <div className="font-medium">To: {r.responder?.name || r.responder?.email}</div>
                  <div className="text-sm text-gray-600">
                    You offered: <b>{r.mySlot?.title}</b> for <b>{r.theirSlot?.title}</b>
                  </div>
                  <div className="text-xs mt-1">Status: {r.status}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
