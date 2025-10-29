import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const STATUS_OPTIONS = [
  { value: "open", label: "Open", color: "bg-green-200 text-green-800" },
  {
    value: "in_progress",
    label: "In Progress",
    color: "bg-amber-200 text-amber-800",
  },
  { value: "closed", label: "Closed", color: "bg-gray-200 text-gray-800" },
];

function getStatusColor(status) {
  const found = STATUS_OPTIONS.find((opt) => opt.value === status);
  return found ? found.color : "bg-gray-200 text-gray-800";
}

export default function TicketPage() {
  const navigate = useNavigate();
  const [authorized, setAuthorized] = useState(false);
  const [tickets, setTickets] = useState([]);
  const [form, setForm] = useState({
    title: "",
    status: "open",
    description: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const session = localStorage.getItem("ticketapp_session");
    if (!session) {
      toast.error("Your session has expired — please log in again.");
      navigate("/auth/login");
    } else {
      setAuthorized(true);
      // Load tickets from localStorage
      const stored = localStorage.getItem("ticketapp_tickets");
      setTickets(stored ? JSON.parse(stored) : []);
    }
  }, [navigate]);

  const validate = (data) => {
    const errs = {};
    if (!data.title.trim()) errs.title = "Title is required.";
    if (!["open", "in_progress", "closed"].includes(data.status))
      errs.status = "Invalid status.";
    if (data.description && data.description.length > 200)
      errs.description = "Description too long (max 200 chars).";
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      toast.error("Please fix the errors in the form.");
      return;
    }
    let updatedTickets;
    if (editingId !== null) {
      updatedTickets = tickets.map((t) =>
        t.id === editingId ? { ...form, id: editingId } : t
      );
      toast.success("Ticket updated!");
    } else {
      const newTicket = { ...form, id: Date.now() };
      updatedTickets = [...tickets, newTicket];
      toast.success("Ticket created!");
    }
    setTickets(updatedTickets);
    localStorage.setItem("ticketapp_tickets", JSON.stringify(updatedTickets));
    setForm({ title: "", status: "open", description: "" });
    setEditingId(null);
    setErrors({});
  };

  const handleEdit = (ticket) => {
    setForm({
      title: ticket.title,
      status: ticket.status,
      description: ticket.description || "",
    });
    setEditingId(ticket.id);
    setErrors({});
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      const updatedTickets = tickets.filter((t) => t.id !== id);
      setTickets(updatedTickets);
      localStorage.setItem("ticketapp_tickets", JSON.stringify(updatedTickets));
      toast.success("Ticket deleted!");
      if (editingId === id) {
        setForm({ title: "", status: "open", description: "" });
        setEditingId(null);
      }
    }
  };

  if (!authorized) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] max-w-[1440px] mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-8 text-indigo-700">
        Ticket Management
      </h2>
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow p-6 w-full max-w-lg mb-8"
      >
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Title *
          </label>
          <input
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 ${
              errors.title ? "border-red-500" : ""
            }`}
          />
          {errors.title && (
            <p className="text-red-500 text-xs mt-1">{errors.title}</p>
          )}
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Status *
          </label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 ${
              errors.status ? "border-red-500" : ""
            }`}
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.status && (
            <p className="text-red-500 text-xs mt-1">{errors.status}</p>
          )}
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 ${
              errors.description ? "border-red-500" : ""
            }`}
            maxLength={200}
          />
          {errors.description && (
            <p className="text-red-500 text-xs mt-1">{errors.description}</p>
          )}
        </div>
        <button
          type="submit"
          className="w-full py-2 px-4 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
        >
          {editingId !== null ? "Update Ticket" : "Create Ticket"}
        </button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
        {tickets.length === 0 ? (
          <p className="text-gray-500">No tickets yet.</p>
        ) : (
          tickets.map((ticket) => (
            <div
              key={ticket.id}
              className="bg-white rounded-xl shadow p-6 flex flex-col mb-2"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-lg">{ticket.title}</span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(
                    ticket.status
                  )}`}
                >
                  {STATUS_OPTIONS.find((opt) => opt.value === ticket.status)
                    ?.label || ticket.status}
                </span>
              </div>
              {ticket.description && (
                <p className="text-gray-500 mb-2">{ticket.description}</p>
              )}
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => handleEdit(ticket)}
                  className="px-4 py-1 bg-amber-100 text-amber-800 rounded shadow hover:bg-amber-200 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(ticket.id)}
                  className="px-4 py-1 bg-red-100 text-red-800 rounded shadow hover:bg-red-200 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
