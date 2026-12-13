import Dashboard from "@/components/admin/Dashboard";
import "@/styles/admin/Admin.css";

export const metadata = {
  robots: { index: false, follow: false },
  title: "Admin Dashboard | EcoVastu Spaces",
  description: "Admin dashboard for managing appointments.",
};

export default function AdminPage() {
  return <Dashboard />;
}