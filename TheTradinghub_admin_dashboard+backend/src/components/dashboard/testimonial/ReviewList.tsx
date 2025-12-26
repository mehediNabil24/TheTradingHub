/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Table, Space, Button, Avatar, Spin, ConfigProvider, theme as antdTheme } from "antd";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Trash2 } from "lucide-react"; // Lucide delete icon
import ReviewEditModal from "./ReviewEditModal";
import { useRouter } from "next/navigation";
import { useGetReviewQuery, useDeleteReviewMutation } from "@/redux/service/auth/review/reviewApi";
import { toast } from "sonner";

interface Review {
  id: string;
  imageUrl?: string | null;
  clientName: string;
  designation: string;
  company: string;
  review: string;
}

const ReviewList: React.FC = () => {
  const router = useRouter();
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);

  // Fetch reviews
  const { data: reviewsData, isLoading, isError } = useGetReviewQuery(undefined);
  const [deleteReview] = useDeleteReviewMutation();
  const reviews: Review[] = reviewsData?.data || [];

  // Show error once
  useEffect(() => {
    if (isError) toast.error("Failed to fetch reviews.");
  }, [isError]);

  // Detect Tailwind/HTML dark class and react to changes
  useEffect(() => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;
    const update = () => setIsDark(root.classList.contains("dark"));
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["class", "data-theme"] });
    return () => observer.disconnect();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      setDeletingId(id);
      await deleteReview(id).unwrap();
      toast.success("Review deleted successfully.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete review.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleUpdate = () => {
    setEditModalVisible(false);
    setSelectedReview(null);
  };

  const columns = useMemo(
    () => [
      { title: "Sl.", render: (_: any, __: any, index: number) => index + 1, width: 80 },
      {
        title: "Image",
        dataIndex: "imageUrl",
        width: 100,
        render: (_: any, record: Review) => {
          const imageUrl = record.imageUrl ? `${record.imageUrl}` : null;
          return imageUrl ? (
            <Avatar src={imageUrl ?? undefined} size={50}>
              {!record.imageUrl && record.clientName?.charAt(0).toUpperCase()}
            </Avatar>
          ) : (
            <Avatar size={50} style={{ backgroundColor: `hsl(${Math.floor(Math.random() * 360)}, 70%, 50%)` }}>
              {record.clientName?.charAt(0).toUpperCase()}
            </Avatar>
          );
        },
      },
      { title: "Name", dataIndex: "clientName", width: 180 },
      { title: "Designation", dataIndex: "designation", width: 180 },
      { title: "Company", dataIndex: "company", width: 180 },
      { title: "Review", dataIndex: "review", width: 420 },
      {
        title: "Action",
        width: 150,
        fixed: "right" as const,
        render: (_: any, record: Review) => (
          <Space size="middle">
            <Button
              icon={<EditOutlined />}
              aria-label="Edit review"
              style={{ backgroundColor: "#FFA600", color: "#000", border: "none" }}
              onClick={() => {
                setSelectedReview(record);
                setEditModalVisible(true);
              }}
            />
            <Button
              icon={<Trash2 size={18} />}
              aria-label="Delete review"
			  style={{ backgroundColor: "#FFA600", color: "#000", border: "none" }}
              danger
              loading={deletingId === record.id}
              onClick={() => handleDelete(record.id)}
            />
          </Space>
        ),
      },
    ],
    [deletingId, handleDelete]
  );

  if (isLoading) return <Spin tip="Loading reviews..." />;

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
      <div className="rounded-xl ">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
          <h2 className="text-[16px] font-bold text-gray-800 dark:text-gray-100">Review List</h2>
          <div className="flex gap-2">
            <Button
              type="primary"
              icon={<PlusOutlined />}
              style={{ backgroundColor: "#FFA600", border: "none", color: "black" }}
              onClick={() => router.push("/dashboard/addReview")}
            >
              Add Review
            </Button>
          </div>
        </div>

        {/* Mobile responsive scroll */}
        <div className="overflow-x-auto">
          <Table
            dataSource={reviews}
            columns={columns}
            rowKey="id"
            loading={isLoading}
            pagination={{}}
            scroll={{ x: true }}
            bordered
            size="middle"
          />
        </div>

        {selectedReview && (
          <ReviewEditModal
            visible={isEditModalVisible}
            review={selectedReview}
            onClose={() => {
              setEditModalVisible(false);
              setSelectedReview(null);
            }}
            onSave={handleUpdate}
          />
        )}
      </div>

      {/* Small global tweaks */}
      <style jsx global>{`
        .ant-table { transition: background-color 0.2s ease, color 0.2s ease; }
        .ant-btn-dangerous { color: #fff; }
      `}</style>
    </ConfigProvider>
  );
};

export default ReviewList;
