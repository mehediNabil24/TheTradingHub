/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Table, Space, Button, ConfigProvider, theme as antdTheme } from "antd";
import { EditOutlined, DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import {
  useGetChooseListQuery,
  useDeleteChooseListMutation,
} from "@/redux/service/auth/admin/adminApi";

import { toast } from "sonner";
import ChooseListEditModal from "./editChooseList";

interface ChooseList {
  id: string;
  title: string;
  description: string;
}

const ChooseListPage: React.FC = () => {
  const router = useRouter();
  const { data, isLoading } = useGetChooseListQuery({});
  const [deleteItem] = useDeleteChooseListMutation();

  const [list, setList] = useState<ChooseList[]>([]);
  const [selectedItem, setSelectedItem] = useState<ChooseList | null>(null);
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);

useEffect(() => {
  if (data?.data) {
    setList([...data.data].reverse());
  }
}, [data]);


  useEffect(() => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;
    const update = () => setIsDark(root.classList.contains("dark"));
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const handleDelete = async (_id: string) => {
    try {
      setDeletingId(_id);
      await deleteItem(_id).unwrap();
      toast.success("Item deleted successfully!");
      setList((prev) => prev.filter((f) => f.id !== _id));
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete item");
    } finally {
      setDeletingId(null);
    }
  };

  const columns = useMemo(
    () => [
      { title: "Title", dataIndex: "title", width: 250 },
      {
        title: "Description",
        dataIndex: "description",
        width: 600,
        render: (html: string) => (
          <div
            className="prose max-w-none text-sm dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ),
      },
      {
        title: "Action",
        width: 200,
        fixed: "right" as const,
        render: (_: any, record: ChooseList) => (
          <Space size="middle">
            <Button
              icon={<EditOutlined />}
              style={{
                backgroundColor: "#FFA600",
                color: "#000",
                border: "none",
              }}
              onClick={() => {
                setSelectedItem(record);
                setEditModalVisible(true);
              }}
            />

            <Button
              icon={<DeleteOutlined />}
              danger
              style={{
                backgroundColor: "#FFA600",
                color: "#000",
                border: "none",
              }}
              loading={deletingId === record.id}
              onClick={() => handleDelete(record.id)}
            />
          </Space>
        ),
      },
    ],
    [list, deletingId]
  );

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: {
          colorPrimary: "#FFA600",
          borderRadius: 10,
        },
      }}
    >
      <div className="rounded-xl">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
          <h2 className="text-[16px] font-bold text-gray-800 dark:text-gray-100">
            Choose List
          </h2>

          <Button
            type="primary"
            icon={<PlusOutlined />}
            style={{ backgroundColor: "#FFA600", border: "none", color: "black" }}
            onClick={() => router.push("/dashboard/chooseList")}
          >
            Add Item
          </Button>
        </div>

        <div className="overflow-x-auto">
          <Table
            dataSource={list}
            columns={columns}
            rowKey="id"
            loading={isLoading}
            pagination={false}
            scroll={{ x: true }}
            bordered
          />
        </div>

        {selectedItem && (
          <ChooseListEditModal
            visible={isEditModalVisible}
            item={selectedItem}
            onClose={() => {
              setEditModalVisible(false);
              setSelectedItem(null);
            }}
            onSave={() => setSelectedItem(null)}
          />
        )}
      </div>

      <style jsx global>{`
        .ant-table {
          transition: background-color 0.2s ease, color 0.2s ease;
        }
        .ant-btn-dangerous {
          color: #fff;
        }
      `}</style>
    </ConfigProvider>
  );
};

export default ChooseListPage;
