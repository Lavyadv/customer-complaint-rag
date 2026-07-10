import ComplaintForm from "@/components/ComplaintForm";

export default function Complaint() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        AI Customer Complaint Classification
      </h1>

      <ComplaintForm />
    </div>
  );
}