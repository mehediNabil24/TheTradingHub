/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Table,
  Spin,
  ConfigProvider,
  theme as antdTheme,
  Button,
  Space,
  Switch,
} from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { toast } from "sonner";
import {
  useGetAdminQuery,
  useDeleteAdminMutation,
  useUpdateAdminMutation,
} from "@/redux/service/auth/admin/adminApi";

interface Admin {
  id: string;
  email: string;
  role: string;
  status: "active" | "inactive";
}

// 🔑 mapping between frontend and backend values
const statusMap: Record<"active" | "inactive", string> = {
  active: "ACTIVE",
  inactive: "INACTIVE", // ⬅️ change this if your backend uses DISABLED/DEACTIVE/etc
};

const reverseStatusMap: Record<string, "active" | "inactive"> = {
  ACTIVE: "active",
  INACTIVE: "inactive", // ⬅️ adjust this to match backend response
};

const AdminList: React.FC = () => {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [isDark, setIsDark] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [statusUpdatingId, setStatusUpdatingId] = useState<string | null>(null);

  const { data, isLoading, isError } = useGetAdminQuery({});
  const [deleteAdmin] = useDeleteAdminMutation();
  const [updateAdmin] = useUpdateAdminMutation();

  // Detect Tailwind's dark mode
  useEffect(() => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;

    const update = () => setIsDark(root.classList.contains("dark"));
    update();

    const observer = new MutationObserver(update);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (data?.success) {
      // normalize statuses from backend & filter out SuperAdmins
      setAdmins(
        data.data
          .filter((admin: any) => admin.role !== "SUPERADMIN") // 👈 skip SuperAdmins
          .map((admin: any) => ({
            ...admin,
            status: reverseStatusMap[admin.status] ?? "inactive",
          }))
      );
    } else if (isError) {
      toast.error("Failed to fetch admins.");
    }
  }, [data, isError]);

  const handleDelete = async (id: string) => {
    try {
      setDeletingId(id);
      await deleteAdmin(id).unwrap();
      setAdmins((prev) => prev.filter((admin) => admin.id !== id));
      toast.success("Admin deleted successfully.");
    } catch (err: any) {
      console.error(err);
      toast.error(err?.data?.message || "Failed to delete admin.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleStatusToggle = async (
    id: string,
    currentStatus: "active" | "inactive"
  ) => {
    try {
      setStatusUpdatingId(id);

      // figure out new backend status
      const newBackendStatus =
        currentStatus === "active" ? statusMap.inactive : statusMap.active;

      await updateAdmin({ id, body: { status: newBackendStatus } }).unwrap();

      setAdmins((prev) =>
        prev.map((admin) =>
          admin.id === id
            ? { ...admin, status: reverseStatusMap[newBackendStatus] }
            : admin
        )
      );

      toast.success(`Status updated to ${newBackendStatus}.`);
    } catch (err: any) {
      console.error(err);
      toast.error(err?.data?.message || "Failed to update status.");
    } finally {
      setStatusUpdatingId(null);
    }
  };

  const columns = useMemo(
    () => [
      {
        title: "Sl.",
        render: (_: any, __: any, index: number) => index + 1,
        width: 80,
      },
      { title: "Email", dataIndex: "email", width: 250 },
      { title: "Role", dataIndex: "role", width: 150 },
      {
        title: "Status",
        dataIndex: "status",
        width: 150,
        render: (_: any, record: Admin) => (
          <Switch
            checked={record.status === "active"}
            checkedChildren={statusUpdatingId === record.id ? "..." : "Active"}
            unCheckedChildren={statusUpdatingId === record.id ? "..." : "Inactive"}
            loading={statusUpdatingId === record.id}
            disabled={statusUpdatingId === record.id}
            onChange={() => handleStatusToggle(record.id, record.status)}
          />
        ),
      },
      {
        title: "Action",
        render: (_: any, record: Admin) => (
          <Space>
            <Button
              aria-label="Delete admin"
              icon={<DeleteOutlined />}
              danger
              loading={deletingId === record.id}
              onClick={() => handleDelete(record.id)}
            />
          </Space>
        ),
        width: 120,
      },
    ],
    [deletingId, statusUpdatingId]
  );

  if (isLoading) return <Spin tip="Loading admins..." />;

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: {
          colorPrimary: "#FFA600",
          borderRadius: 10,
        },
        components: {
          Table: {
            borderColor: isDark ? "#303030" : "#E5E7EB",
            headerBg: isDark ? "#141414" : "#fafafa",
            headerColor: isDark ? "#e5e7eb" : "#111827",
            rowHoverBg: isDark ? "#1f1f1f" : "#f5f5f5",
          },
        },
      }}
    >
      <div className="rounded-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[16px] font-bold text-gray-800 dark:text-gray-100">
            Admin List
          </h2>
        </div>

        <Table
          dataSource={admins}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10, showSizeChanger: true }}
          scroll={{ x: true }}
          bordered
          size="middle"
        />
      </div>

      {/* Local style refinements for dark mode */}
      <style jsx global>{`
        .ant-table {
          transition: background-color 0.2s ease, color 0.2s ease;
        }
      `}</style>
    </ConfigProvider>
  );
};

export default AdminList;
