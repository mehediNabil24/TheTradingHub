/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Table,
  ConfigProvider,
  theme as antdTheme,
  Spin,
  Popconfirm,
  Button,
  Space,
  Modal,
  Input,
} from "antd";
import {
  DeleteOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  SaveOutlined,
  EditOutlined,
} from "@ant-design/icons";
import {
  useGetAllUserQuery,
  useDeleteUserMutation,
  useUpdateUserOrderMutation,
  useUpdateUserNameMutation,

} from "@/redux/service/auth/user/userApi";
import { toast } from "sonner";

interface User {
  userId: string;
  email: string;
  id: string;
  name: string;
  orderingIndex: number;
}

const UserList: React.FC = () => {
  const [isDark, setIsDark] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [movedUsers, setMovedUsers] = useState<Record<string, number>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [pageSize, setPageSize] = useState(10);

  // Edit modal state
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editName, setEditName] = useState("");

  const { data, isLoading, isError } = useGetAllUserQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  const [deleteUser] = useDeleteUserMutation();
  const [updateUserOrder] = useUpdateUserOrderMutation();
  const [editUser] = useUpdateUserNameMutation(); // ✅ new mutation hook

  // Detect theme
  useEffect(() => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;
    const update = () => setIsDark(root.classList.contains("dark"));
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["class", "data-theme"] });
    return () => observer.disconnect();
  }, []);

  // Load users
  useEffect(() => {
    if (data?.user) {
      const sorted = [...data.user].sort(
        (a, b) => (a.orderingIndex ?? 0) - (b.orderingIndex ?? 0)
      );
      const mappedUsers = sorted.map((u: any) => ({
        userId: u.refUserUniquId,
        email: u.email,
        id: u.id,
        name: u.name,
        orderingIndex: u.orderingIndex,
      }));
      setUsers(mappedUsers);
      setMovedUsers({});
    }
  }, [data]);

  // Delete user
  const handleDelete = async (id: string) => {
    try {
      await deleteUser(id).unwrap();
      toast.success("User deleted successfully!");
      setUsers((prev) => prev.filter((u) => u.id !== id));
      setMovedUsers((prev) => {
        const newMoved = { ...prev };
        delete newMoved[id];
        return newMoved;
      });
    } catch (err: any) {
      const msg =
        err?.data?.message || err?.data || err?.error || "Failed to delete user";
      toast.error(msg);
    }
  };

  // Save order changes
  const handleSaveOrder = async () => {
    if (!Object.keys(movedUsers).length) return;
    setIsSaving(true);
    try {
      await Promise.all(
        Object.entries(movedUsers).map(([id, newIndex]) =>
          updateUserOrder({ moveIndexNumber: newIndex, itemId: id })
        )
      );
      toast.success(`${Object.keys(movedUsers).length} user(s) order updated!`);
      setMovedUsers({});
    } catch (err) {
      console.error(err);
      toast.error("Failed to update user order");
    } finally {
      setIsSaving(false);
    }
  };

  // Move user up/down
  const moveUser = (id: string, direction: "up" | "down") => {
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) return;
    const newList = [...users];
    let newIndex = idx;

    if (direction === "up" && idx > 0) {
      [newList[idx - 1], newList[idx]] = [newList[idx], newList[idx - 1]];
      newIndex = idx - 1;
    } else if (direction === "down" && idx < users.length - 1) {
      [newList[idx + 1], newList[idx]] = [newList[idx], newList[idx + 1]];
      newIndex = idx + 1;
    } else return;

    const updatedList = newList.map((item, index) => ({
      ...item,
      orderingIndex: index + 1,
    }));
    setUsers(updatedList);
    setMovedUsers((prev) => ({
      ...prev,
      [id]: updatedList.find((u) => u.id === id)!.orderingIndex,
    }));
  };

  // Handle Edit
  const openEditModal = (user: User) => {
    setEditingUser(user);
    setEditName(user.name);
    setIsModalVisible(true);
  };

 const handleEditSave = async () => {
  if (!editingUser) return;
  try {
    const formData = new FormData();
    formData.append("data", JSON.stringify({ name: editName }));

    await editUser({ id: editingUser.id, body: formData }).unwrap();

    setUsers((prev) =>
      prev.map((u) =>
        u.id === editingUser.id ? { ...u, name: editName } : u
      )
    );

    toast.success("User name updated successfully!");
    setIsModalVisible(false);
    setEditingUser(null);
  } catch (err: any) {
    console.error(err);
    toast.error("Failed to update user name");
  }
};


  const firstUserId = users[0]?.id ?? null;
  const lastUserId = users[users.length - 1]?.id ?? null;
  const hasUnsavedChanges = Object.keys(movedUsers).length > 0;

  // Table Columns
  const columns = useMemo(
    () => [
      {
        title: "Order",
        dataIndex: "orderingIndex",
        width: 80,
        render: (_: any, record: User) => <span>{record.orderingIndex}</span>,
      },
      { title: "User ID", dataIndex: "userId", width: 150 },
      { title: "Name", dataIndex: "name", width: 200 },
      { title: "Email", dataIndex: "email", width: 250 },
      {
        title: "Action",
        width: 260,
        render: (_: any, record: User) => (
          <Space size="middle">
            <Button
              icon={<ArrowUpOutlined />}
              onClick={() => moveUser(record.id, "up")}
              disabled={record.id === firstUserId}
              size="small"
            />
            <Button
              icon={<ArrowDownOutlined />}
              onClick={() => moveUser(record.id, "down")}
              disabled={record.id === lastUserId}
              size="small"
            />
            <Button
              icon={<EditOutlined />}
              size="small"
              onClick={() => openEditModal(record)}
            />
            <Popconfirm
              title="Are you sure you want to delete this user?"
              onConfirm={() => handleDelete(record.id)}
              okText="Yes"
              cancelText="No"
            >
              <DeleteOutlined className="text-red-500 cursor-pointer" />
            </Popconfirm>
            {movedUsers[record.id] && (
              <span className="text-sm text-orange-500">
                ({movedUsers[record.id]} moved)
              </span>
            )}
          </Space>
        ),
      },
    ],
    [firstUserId, lastUserId, movedUsers]
  );

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-64">
        <Spin size="large" />
      </div>
    );
  if (isError)
    return <p className="text-red-500 text-center mt-4">Failed to load users.</p>;

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: { colorPrimary: "#FFA600", borderRadius: 10 },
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
            User List
          </h2>
          <Button
            type="primary"
            icon={<SaveOutlined />}
            onClick={handleSaveOrder}
            loading={isSaving}
            disabled={!hasUnsavedChanges || isSaving}
          >
            {hasUnsavedChanges ? "Save Order *" : "Save Order"}
          </Button>
        </div>

      <Table
  className="pagination-table"
  dataSource={users}
  columns={columns}
  rowKey="id"
  pagination={{
    pageSize,
    showSizeChanger: true,
    pageSizeOptions: ["10", "20", "50", "100","500"],
    onShowSizeChange: (_, size) => setPageSize(size),
  }}
  scroll={{ x: true }}
  bordered
  size="middle"
/>


        {/* 🆕 Edit Modal */}
        <Modal
          title="Edit User Name"
          open={isModalVisible}
          onOk={handleEditSave}
          onCancel={() => setIsModalVisible(false)}
          okText="Save"
          cancelText="Cancel"
        >
          <Input
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            placeholder="Enter new name"
          />
        </Modal>
      </div>
    </ConfigProvider>
  );
};

export default UserList;
