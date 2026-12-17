import { useEffect, useMemo, useState } from "react";
import DashboardLayout from "../../templates/DashboardLayout";
import Button from "../../atoms/Button";
import EditContactModal from "../../components/EditContactModal";
import {
  useBulkDeleteContacts,
  useContacts,
  useDeleteContact,
  useExportExcel,
  useExportToSheet,
  useUpdateContact,
} from "../../api/contactApi";

const StatCard = ({ label, value, accent }) => (
  <div
    style={{
      background: "var(--white)",
      borderRadius: "var(--radius-md)",
      padding: "20px 22px",
      boxShadow: "var(--shadow-card)",
      border: "1px solid rgba(10,38,71,0.06)",
      flex: "1 1 180px",
    }}
  >
    <p style={{ fontSize: "0.8rem", color: "var(--slate-600)", marginBottom: "6px" }}>{label}</p>
    <p style={{ fontSize: "1.8rem", fontFamily: "var(--font-display)", fontWeight: 700, color: accent || "var(--navy-900)" }}>
      {value}
    </p>
  </div>
);

const STATUS_STYLES = {
  sent: { bg: "rgba(26,127,55,0.1)", color: "#1a7f37", label: "Sent" },
  failed: { bg: "rgba(198,40,40,0.1)", color: "#c62828", label: "Failed" },
  pending: { bg: "rgba(217,130,12,0.12)", color: "var(--gold-700)", label: "Pending" },
};

const EmailStatusTag = ({ status }) => {
  const s = STATUS_STYLES[status] || STATUS_STYLES.pending;
  return (
    <span
      style={{
        display: "inline-block",
        padding: "5px 14px",
        borderRadius: "999px",
        fontSize: "0.75rem",
        fontWeight: 700,
        fontFamily: "var(--font-display)",
        background: s.bg,
        color: s.color,
      }}
    >
      {s.label}
    </span>
  );
};

const cellStyle = { padding: "14px 18px", fontSize: "0.85rem" };

const AdminDashboard = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [banner, setBanner] = useState(null);
  const [editing, setEditing] = useState(null);
  const [selected, setSelected] = useState([]);
  const limit = 10;

  // Debounce so every keystroke doesn't fire a request at the API.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [search]);

  const { data, isLoading, isError, isFetching } = useContacts({ page, limit, search: debouncedSearch });
  const sheetMutation = useExportToSheet();
  const excelMutation = useExportExcel();
  const updateMutation = useUpdateContact();
  const deleteMutation = useDeleteContact();
  const bulkDeleteMutation = useBulkDeleteContacts();

  const contacts = data?.data || [];
  const total = data?.total || 0;
  const totalPages = data?.totalPages || 1;

  // Clear stale selections whenever the visible rows change.
  useEffect(() => {
    setSelected((prev) => prev.filter((id) => contacts.some((c) => c._id === id)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const stats = useMemo(() => {
    const sent = contacts.filter((c) => c.emailStatus === "sent").length;
    const failed = contacts.filter((c) => c.emailStatus === "failed").length;
    return { sent, failed };
  }, [contacts]);

  const allOnPageSelected = contacts.length > 0 && selected.length === contacts.length;

  const toggleAll = () => setSelected(allOnPageSelected ? [] : contacts.map((c) => c._id));

  const toggleOne = (id) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  /* ---------------- Excel ---------------- */
  const handleExcelDownload = async () => {
    setBanner(null);
    try {
      const fileName = await excelMutation.mutateAsync(debouncedSearch);
      setBanner({ type: "success", text: `Downloaded ${fileName}` });
    } catch (err) {
      setBanner({ type: "error", text: "Could not generate the Excel file. Please try again." });
    }
  };

  /* ---------------- Google Sheets ---------------- */
  const handleSheetSync = async () => {
    setBanner(null);
    try {
      const res = await sheetMutation.mutateAsync();
      setBanner({ type: "success", text: res.message, url: res.sheetUrl });
    } catch (err) {
      setBanner({
        type: "error",
        text: err?.response?.data?.message || "Sync failed. Check the Google Sheets configuration.",
      });
    }
  };

  /* ---------------- Edit ---------------- */
  const handleSaveEdit = async ({ id, values }) => {
    const res = await updateMutation.mutateAsync({ id, values });
    setEditing(null);
    setBanner({ type: "success", text: res.message || "Application updated." });
  };

  /* ---------------- Delete ---------------- */
  const handleDelete = async (contact) => {
    const confirmed = window.confirm(
      `Delete the application from ${contact.fullName}?\n\nThis cannot be undone.`
    );
    if (!confirmed) return;

    setBanner(null);
    try {
      const res = await deleteMutation.mutateAsync(contact._id);
      setSelected((prev) => prev.filter((id) => id !== contact._id));
      // Stepping back a page keeps the table from landing on an empty view
      // after deleting the last row of the last page.
      if (contacts.length === 1 && page > 1) setPage((p) => p - 1);
      setBanner({ type: "success", text: res.message });
    } catch (err) {
      setBanner({
        type: "error",
        text: err?.response?.data?.message || "Could not delete the application.",
      });
    }
  };

  const handleBulkDelete = async () => {
    const confirmed = window.confirm(
      `Delete ${selected.length} selected application(s)?\n\nThis cannot be undone.`
    );
    if (!confirmed) return;

    setBanner(null);
    try {
      const res = await bulkDeleteMutation.mutateAsync(selected);
      if (contacts.length === selected.length && page > 1) setPage((p) => p - 1);
      setSelected([]);
      setBanner({ type: "success", text: res.message });
    } catch (err) {
      setBanner({
        type: "error",
        text: err?.response?.data?.message || "Could not delete the selected applications.",
      });
    }
  };

  const busy = deleteMutation.isPending || bulkDeleteMutation.isPending;

  return (
    <DashboardLayout
      eyebrow="Admin Panel"
      title="Student Applications"
      subtitle="Every inquiry submitted through the Contact Us form — search, edit, delete and export."
      actions={
        <>
          <Button variant="primary" onClick={handleExcelDownload} disabled={excelMutation.isPending}>
            {excelMutation.isPending ? "Preparing…" : "⤓ Download Excel"}
          </Button>
          <Button variant="subtle" onClick={handleSheetSync} disabled={sheetMutation.isPending}>
            {sheetMutation.isPending ? "Syncing…" : "⇪ Sync to Google Sheets"}
          </Button>
        </>
      }
    >
      {banner && (
        <div
          style={{
            marginBottom: "20px",
            padding: "14px 18px",
            borderRadius: "10px",
            background: banner.type === "success" ? "rgba(31,111,201,0.08)" : "rgba(198,40,40,0.08)",
            color: banner.type === "success" ? "var(--navy-800)" : "#c62828",
            fontSize: "0.9rem",
            display: "flex",
            justifyContent: "space-between",
            gap: "16px",
            alignItems: "center",
          }}
        >
          <span>
            {banner.text}{" "}
            {banner.url && (
              <a href={banner.url} target="_blank" rel="noreferrer" style={{ fontWeight: 700, color: "var(--blue-600)" }}>
                Open Sheet →
              </a>
            )}
          </span>
          <button
            type="button"
            onClick={() => setBanner(null)}
            aria-label="Dismiss"
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.1rem", color: "inherit" }}
          >
            ×
          </button>
        </div>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginBottom: "28px" }}>
        <StatCard label="Total Applications" value={total} />
        <StatCard label="Emails Sent (this page)" value={stats.sent} accent="#1a7f37" />
        <StatCard label="Emails Failed (this page)" value={stats.failed} accent="#c62828" />
      </div>

      <div
        style={{
          background: "var(--white)",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-soft)",
          border: "1px solid rgba(10,38,71,0.06)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
            padding: "18px 22px",
            borderBottom: "1px solid rgba(10,38,71,0.06)",
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            placeholder="Search by name, email, country, university…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: "1 1 260px",
              padding: "11px 16px",
              borderRadius: "10px",
              border: "1.5px solid var(--slate-300)",
              fontSize: "0.9rem",
              fontFamily: "var(--font-body)",
            }}
          />
          {selected.length > 0 && (
            <Button variant="danger" size="sm" onClick={handleBulkDelete} disabled={busy}>
              {bulkDeleteMutation.isPending ? "Deleting…" : `🗑 Delete selected (${selected.length})`}
            </Button>
          )}
          {isFetching && <span style={{ fontSize: "0.8rem", color: "var(--slate-600)" }}>Refreshing…</span>}
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "1060px" }}>
            <thead>
              <tr style={{ background: "rgba(10,38,71,0.03)", textAlign: "left" }}>
                <th style={{ padding: "12px 18px", width: "44px" }}>
                  <input
                    type="checkbox"
                    checked={allOnPageSelected}
                    onChange={toggleAll}
                    aria-label="Select all rows on this page"
                    style={{ width: "16px", height: "16px", cursor: "pointer" }}
                  />
                </th>
                {["#", "Student", "Contact", "IELTS", "GPA", "Country", "University", "Email", "Submitted", "Actions"].map(
                  (h) => (
                    <th
                      key={h}
                      style={{
                        padding: "12px 18px",
                        fontSize: "0.78rem",
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        color: "var(--slate-600)",
                        fontFamily: "var(--font-display)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr>
                  <td colSpan={11} style={{ padding: "40px", textAlign: "center", color: "var(--slate-600)" }}>
                    Loading applications…
                  </td>
                </tr>
              )}
              {isError && !isLoading && (
                <tr>
                  <td colSpan={11} style={{ padding: "40px", textAlign: "center", color: "#c62828" }}>
                    Failed to load applications.
                  </td>
                </tr>
              )}
              {!isLoading && !isError && contacts.length === 0 && (
                <tr>
                  <td colSpan={11} style={{ padding: "40px", textAlign: "center", color: "var(--slate-600)" }}>
                    No applications found.
                  </td>
                </tr>
              )}
              {contacts.map((c, i) => (
                <tr
                  key={c._id}
                  style={{
                    borderTop: "1px solid rgba(10,38,71,0.06)",
                    background: selected.includes(c._id) ? "rgba(31,111,201,0.05)" : "transparent",
                  }}
                >
                  <td style={{ padding: "14px 18px" }}>
                    <input
                      type="checkbox"
                      checked={selected.includes(c._id)}
                      onChange={() => toggleOne(c._id)}
                      aria-label={`Select ${c.fullName}`}
                      style={{ width: "16px", height: "16px", cursor: "pointer" }}
                    />
                  </td>
                  <td style={{ ...cellStyle, color: "var(--slate-600)" }}>{(page - 1) * limit + i + 1}</td>
                  <td style={{ ...cellStyle, fontWeight: 600, fontSize: "0.88rem" }}>{c.fullName}</td>
                  <td style={cellStyle}>
                    <div>{c.email}</div>
                    <div style={{ color: "var(--slate-600)" }}>{c.phone || "-"}</div>
                  </td>
                  <td style={cellStyle}>{c.ieltsScore}</td>
                  <td style={cellStyle}>{c.gpa}</td>
                  <td style={cellStyle}>{c.country}</td>
                  <td style={cellStyle}>{c.interestedUniversity}</td>
                  <td style={{ padding: "14px 18px" }}>
                    <EmailStatusTag status={c.emailStatus} />
                  </td>
                  <td style={{ ...cellStyle, fontSize: "0.82rem", color: "var(--slate-600)", whiteSpace: "nowrap" }}>
                    {new Date(c.createdAt).toLocaleDateString()}
                  </td>
                  <td style={{ padding: "14px 18px", whiteSpace: "nowrap" }}>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <Button variant="subtle" size="sm" onClick={() => setEditing(c)} title="Edit this application">
                        ✎ Edit
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(c)}
                        disabled={busy}
                        title="Delete this application"
                      >
                        🗑 Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 22px",
            borderTop: "1px solid rgba(10,38,71,0.06)",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <span style={{ fontSize: "0.85rem", color: "var(--slate-600)" }}>
            Page {page} of {totalPages} · {total} total
          </span>
          <div style={{ display: "flex", gap: "10px" }}>
            <Button variant="subtle" onClick={() => setPage((p) => Math.max(p - 1, 1))} disabled={page <= 1}>
              ← Prev
            </Button>
            <Button
              variant="subtle"
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={page >= totalPages}
            >
              Next →
            </Button>
          </div>
        </div>
      </div>

      <EditContactModal
        contact={editing}
        onClose={() => setEditing(null)}
        onSave={handleSaveEdit}
        saving={updateMutation.isPending}
      />
    </DashboardLayout>
  );
};

export default AdminDashboard;
