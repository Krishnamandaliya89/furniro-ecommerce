import AdminGuard from "@/components/common/AdminGuard";

export const metadata = {
  title: "Admin Dashboard",
  description: "Furniro Store Management Hub",
};

export default function AdminLayout({ children }) {
  return <AdminGuard>{children}</AdminGuard>;
}
