import { useState, useEffect } from "react";
import { collection, addDoc, query, where, onSnapshot, orderBy } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { useAuth } from "../context/AuthContext";

export default function RiderDashboard() {
  const { user, userData } = useAuth();
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [fare, setFare] = useState("");
  const [rides, setRides] = useState([]);

  // Fetch rider's rides in real-time
  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "rides"),
      where("riderId", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setRides(list);
    });

    return unsubscribe;
  }, [user]);

  const handleRequestRide = async (e) => {
    e.preventDefault();
    if (!pickup || !destination) return alert("Please fill all fields");

    const fareAmount = fare || "₦150"; // simple default for MVP

    await addDoc(collection(db, "rides"), {
      riderId: user.uid,
      riderName: userData?.name || "Anonymous",
      pickup,
      destination,
      fare: fareAmount,
      status: "requested",
      createdAt: new Date(),
    });

    setPickup("");
    setDestination("");
    setFare("");
    alert("Ride requested successfully!");
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 border rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Rider Dashboard</h2>

      {/* Ride Request Form */}
      <form onSubmit={handleRequestRide} className="space-y-4 mb-8">
        <input
          type="text"
          placeholder="Pickup location"
          className="w-full p-3 border rounded"
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
        />
        <input
          type="text"
          placeholder="Destination"
          className="w-full p-3 border rounded"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />
        <input
          type="text"
          placeholder="Fare (optional)"
          className="w-full p-3 border rounded"
          value={fare}
          onChange={(e) => setFare(e.target.value)}
        />
        <button type="submit" className="w-full p-3 bg-black text-white rounded hover:bg-gray-800">
          Request Ride
        </button>
      </form>

      {/* Ride History */}
      <h3 className="text-xl font-semibold mb-2">Your Ride History</h3>
      {rides.length === 0 ? (
        <p className="text-gray-500 text-sm">No rides yet.</p>
      ) : (
        <div className="space-y-3">
          {rides.map((r) => (
            <div key={r.id} className="p-3 border rounded flex justify-between items-center">
              <div>
                <div className="font-medium">{r.pickup} → {r.destination}</div>
                <div className="text-sm text-gray-600">
                  Fare: {r.fare} • Status:{" "}
                  <span
                    className={`font-semibold ${
                      r.status === "completed"
                        ? "text-green-600"
                        : r.status === "cancelled"
                        ? "text-red-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {r.status}
                  </span>
                </div>
              </div>
              <button
                disabled={r.status !== "requested"}
                className="px-3 py-1 border rounded text-sm hover:bg-gray-100 disabled:opacity-50"
                onClick={() => alert("Feature coming soon: cancel or pay")}
              >
                Options
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
