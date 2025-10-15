import { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  onSnapshot,
  updateDoc,
  doc,
  orderBy,
} from "firebase/firestore";
import { db } from "../firebaseConfig";
import { useAuth } from "../context/AuthContext";

export default function DriverDashboard() {
  const { user, userData } = useAuth();
  const [availableRides, setAvailableRides] = useState([]);
  const [myRides, setMyRides] = useState([]);
  const [loading, setLoading] = useState(true); 

  // 🔹 Fetch available rides (status = "requested")
  useEffect(() => {
    const q = query(
      collection(db, "rides"),
      where("status", "==", "requested"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setAvailableRides(list);
    });

    return unsubscribe;
  }, []);

  // 🔹 Fetch rides accepted by this driver
useEffect(() => {
  if (!user?.uid) return;

  const q = query(
    collection(db, "rides"),
    where("driverId", "==", user.uid),
    orderBy("createdAt", "desc")
  );

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      console.log("My rides snapshot:", list);
      setMyRides(list);
      setLoading(false);
    },
    (error) => {
      console.error("Snapshot error:", error);
      setLoading(false);
    }
  );

  return () => unsubscribe();
}, [user?.uid]);



  // 🔹 Accept a ride
  const handleAcceptRide = async (rideId) => {
    try {
      const rideRef = doc(db, "rides", rideId);
      await updateDoc(rideRef, {
        status: "accepted",
        driverId: user.uid,
        driverName: userData?.name || "Unnamed Driver",
      });
      alert("Ride accepted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to accept ride");
    }
  };

  // 🔹 Complete a ride
  const handleCompleteRide = async (rideId) => {
    try {
      const rideRef = doc(db, "rides", rideId);
      await updateDoc(rideRef, {
        status: "completed",
        completedAt: new Date(),
      });
      alert("Ride marked as completed ✅");
    } catch (err) {
      console.error("Error completing ride:", err);
      alert("Failed to mark ride as completed");
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 border rounded-lg">
      <h2 className="text-2xl font-bold mb-6">Driver Dashboard</h2>

      {/* ===================== AVAILABLE RIDES ===================== */}
      <section className="mb-10">
        <h3 className="text-xl font-semibold mb-3">Available Ride Requests</h3>
        {availableRides.length === 0 ? (
          <p className="text-gray-500 text-sm">No available ride requests right now.</p>
        ) : (
          <div className="space-y-3">
            {availableRides.map((r) => (
              <div
                key={r.id}
                className="p-3 border rounded flex justify-between items-center hover:bg-gray-50 transition"
              >
                <div>
                  <div className="font-medium">
                    {r.pickup} → {r.destination}
                  </div>
                  <div className="text-sm text-gray-600">
                    Rider: {r.riderName || "Unknown"} • Fare: {r.fare}
                  </div>
                </div>
                <button
                  onClick={() => handleAcceptRide(r.id)}
                  className="px-3 py-1 bg-black text-white rounded hover:bg-gray-800 text-sm"
                >
                  Accept
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ===================== MY ACCEPTED RIDES ===================== */}
      <section>
        <h3 className="text-xl font-semibold mb-3">My Accepted Rides</h3>
        {myRides.length === 0 ? (
          <p className="text-gray-500 text-sm">You haven’t accepted any rides yet.</p>
        ) : (
          <div className="space-y-3">
            {myRides.map((r) => (
              <div
                key={r.id}
                className="p-3 border rounded flex justify-between items-center hover:bg-gray-50 transition"
              >
                <div>
                  <div className="font-medium">
                    {r.pickup} → {r.destination}
                  </div>
                  <div className="text-sm text-gray-600">
                    Fare: {r.fare} • Status:{" "}
                    <span
                      className={`font-semibold ${
                        r.status === "completed"
                          ? "text-green-600"
                          : r.status === "accepted"
                          ? "text-blue-600"
                          : "text-gray-600"
                      }`}
                    >
                      {r.status}
                    </span>
                  </div>
                </div>

                {/* ✅ FIXED COMPLETE BUTTON */}
                <div className="flex gap-2 items-center">
                  <button
                    className={`px-3 py-1 border rounded text-sm transition ${
                      r.status === "completed"
                        ? "bg-green-100 text-green-700 cursor-default"
                        : "hover:bg-green-600 hover:text-white"
                    }`}
                    disabled={r.status === "completed"}
                    onClick={() => handleCompleteRide(r.id)}
                  >
                    {r.status === "completed" ? "Completed" : "Complete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
