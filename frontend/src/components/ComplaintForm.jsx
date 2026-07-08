import { useState } from "react";
import api from "../services/api";

export default function ComplaintForm() {

  const [complaint, setComplaint] = useState("");

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);

  async function classifyComplaint() {

    if (!complaint.trim()) return;

    setLoading(true);

    try {

      const response = await api.post("/classify", {
        complaint,
      });

      setResult(response.data);

    } catch (error) {

      alert("Backend not running!");

    }

    setLoading(false);

  }

  return (

    <div className="bg-white rounded-xl shadow-xl p-8">

      <h2 className="text-2xl font-bold mb-5">

        Customer Complaint

      </h2>

      <textarea

        rows="6"

        value={complaint}

        onChange={(e)=>setComplaint(e.target.value)}

        className="w-full border rounded-lg p-4"

        placeholder="Example: I have not received my refund."

      />

      <button

        onClick={classifyComplaint}

        className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"

      >

        {loading ? "Analyzing..." : "Classify Complaint"}

      </button>

      {result && (

        <div className="mt-10 border-t pt-8">

          <h2 className="text-2xl font-bold mb-6">

            Classification Result

          </h2>

          <div className="grid grid-cols-2 gap-5">

            <div className="bg-gray-100 rounded-lg p-4">

              <b>Category</b>

              <p>{result.category}</p>

            </div>

            <div className="bg-gray-100 rounded-lg p-4">

              <b>Subcategory</b>

              <p>{result.subcategory}</p>

            </div>

            <div className="bg-gray-100 rounded-lg p-4">

              <b>Priority</b>

              <p>{result.priority}</p>

            </div>

            <div className="bg-gray-100 rounded-lg p-4">

              <b>Confidence</b>

              <p>{result.confidence}</p>

            </div>

          </div>

          <div className="bg-gray-100 rounded-lg mt-6 p-5">

            <b>Reason</b>

            <p className="mt-2">{result.reason}</p>

          </div>

          <div className="bg-green-50 rounded-lg mt-6 p-5">

            <b>Suggested Response</b>

            <p className="mt-2">{result.suggested_response}</p>

          </div>

        </div>

      )}

    </div>

  );

}