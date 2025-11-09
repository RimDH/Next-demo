"use client";
import { useState } from "react";
import EmployeeForm from "./EmployeeForm";

export default function EmployeeList({ initial }) {
    const [list, setList] = useState(initial);
    const [editing, setEditing] = useState(null);

    async function refresh() {
        const res = await fetch("/api/employees");
        const data = await res.json();
        setList(data.employees);
    }

    async function remove(id) {
        await fetch(`/api/employees?id=${id}`, { method: "DELETE" });
        refresh();
    }

    async function save(data) {
        const method = data._id ? "PUT" : "POST";
        await fetch("/api/employees", {
            method,
            body: JSON.stringify(data),
        });
        setEditing(null);
        refresh();
    }

    return (
        <section>
            <EmployeeForm onSave={save} editing={editing} onCancel={() => setEditing(null)} />
            <ul className="mt-6 space-y-4">
                {list.map(emp => (
                    <li key={emp._id} className="p-4 border rounded flex justify-between">
                        <div>
                            <h3 className="font-semibold">{emp.name}</h3>
                            <p className="text-sm text-slate-600">{emp.position}</p>
                            <p className="text-sm text-slate-800">${emp.salary}</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => setEditing(emp)} className="border px-2 py-1 rounded">Edit</button>
                            <button onClick={() => remove(emp._id)} className="bg-red-600 text-white px-2 py-1 rounded">Delete</button>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
