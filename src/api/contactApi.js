import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axiosClient from "./axiosClient";

const submitContact = async (payload) => {
  const { data } = await axiosClient.post("/contact", payload);
  return data;
};

export const useSubmitContact = () =>
  useMutation({
    mutationFn: submitContact,
  });

// --- Admin: paginated + searchable inquiry table ---
const fetchContacts = async ({ page, limit, search }) => {
  const { data } = await axiosClient.get("/contact", { params: { page, limit, search } });
  return data;
};

export const useContacts = ({ page = 1, limit = 20, search = "" }) =>
  useQuery({
    queryKey: ["contacts", page, limit, search],
    queryFn: () => fetchContacts({ page, limit, search }),
    keepPreviousData: true,
  });

// --- Admin: edit an existing application ---
const updateContact = async ({ id, values }) => {
  const { data } = await axiosClient.put(`/contact/${id}`, values);
  return data;
};

export const useUpdateContact = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateContact,
    // Re-fetch the table so the edited row shows its new values immediately.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["contacts"] }),
  });
};

// --- Admin: delete one application ---
const deleteContact = async (id) => {
  const { data } = await axiosClient.delete(`/contact/${id}`);
  return data;
};

export const useDeleteContact = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteContact,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["contacts"] }),
  });
};

// --- Admin: delete several selected applications at once ---
const bulkDeleteContacts = async (ids) => {
  const { data } = await axiosClient.post("/contact/bulk-delete", { ids });
  return data;
};

export const useBulkDeleteContacts = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: bulkDeleteContacts,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["contacts"] }),
  });
};

// --- Admin: download every application as an .xlsx file ---
//
// Fetched as a blob through axiosClient so the Authorization header is
// attached (a plain <a href> download would be unauthenticated), then handed
// to the browser via a temporary object URL.
export const downloadContactsExcel = async (search = "") => {
  const response = await axiosClient.get("/contact/export-excel", {
    params: { search },
    responseType: "blob",
  });

  const disposition = response.headers["content-disposition"] || "";
  const match = disposition.match(/filename="?([^"]+)"?/);
  const fileName = match ? match[1] : `applications-${new Date().toISOString().slice(0, 10)}.xlsx`;

  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);

  return fileName;
};

export const useExportExcel = () =>
  useMutation({
    mutationFn: downloadContactsExcel,
  });

// --- Admin: trigger a full re-sync of every inquiry to Google Sheets ---
const exportContactsToSheet = async () => {
  const { data } = await axiosClient.post("/contact/export-sheet");
  return data;
};

export const useExportToSheet = () =>
  useMutation({
    mutationFn: exportContactsToSheet,
  });

// --- Student: their own submitted applications ---
const fetchMyApplications = async () => {
  const { data } = await axiosClient.get("/contact/mine");
  return data;
};

export const useMyApplications = () =>
  useQuery({
    queryKey: ["my-applications"],
    queryFn: fetchMyApplications,
  });
