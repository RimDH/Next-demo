import { connectDB } from "../lib/mongoose";
import Employee from "../models/Employee";
import EmployeeList from "./components/EmployeeList";

export default async function Page() {
  await connectDB();
  const employees = await Employee.find().sort({ createdAt: -1 }).lean();
  const serialized = employees.map(e => ({ ...e, _id: e._id.toString() }));

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Employee Manager</h1>
      <EmployeeList initial={serialized} />
    </main>
  );
}
