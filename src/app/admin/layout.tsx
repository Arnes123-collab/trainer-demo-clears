import AdminAvatar from '@/components/admin/AdminAvatar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AdminAvatar />
      {children}
    </>
  );
}
