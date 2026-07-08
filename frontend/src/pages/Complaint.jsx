import ComplaintForm from "@/components/ComplaintForm";
export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">

      <div className="bg-blue-700 text-white shadow-lg">

        <div className="max-w-6xl mx-auto py-6 px-6">

          <h1 className="text-3xl font-bold">
            🤖 AI Customer Complaint Classification
          </h1>

          <p className="text-blue-100 mt-2">
            Retrieval Augmented Generation (RAG)
          </p>

        </div>

      </div>

      <div className="max-w-5xl mx-auto mt-10">

        <ComplaintForm />

      </div>

    </div>
  );
}