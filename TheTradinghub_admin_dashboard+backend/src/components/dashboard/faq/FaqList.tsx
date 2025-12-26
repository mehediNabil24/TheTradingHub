/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Table, Space, Button, ConfigProvider, theme as antdTheme } from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from "@ant-design/icons";
import SortableJS from "sortablejs";
import FaqEditModal from "./EditFaq";
import { useRouter } from "next/navigation";
import {
  useGetFaqQuery,
  useDeleteFaqMutation,
  useUpdateFaqOrderMutation,
} from "@/redux/service/auth/faq/faqApi";
import { toast } from "sonner";

interface FAQ {
  id: string;
  question: string;
  answer: string;
  orderingIndex: number;
}

interface SortableWrapperProps {
  list: FAQ[];
  setList: (newList: FAQ[]) => void;
  children: React.ReactNode;
}

const SortableWrapper: React.FC<SortableWrapperProps> = ({
  list,
  setList,
  children,
}) => {
  const el = useRef<HTMLTableSectionElement>(null);

  useEffect(() => {
    if (!el.current) return;

    const sortable = SortableJS.create(el.current, {
      animation: 150,
      handle: ".drag-handle",
      dataIdAttr: "data-id",
      onEnd: () => {
        const ids = sortable.toArray();
        const newList = ids
          .map((id) => list.find((item) => item.id === id)!)
          .filter(Boolean);

        setList(
          newList.map((item, idx) => ({
            ...item,
            orderingIndex: idx + 1,
          }))
        );
      },
    });

    return () => sortable.destroy();
  }, [list, setList]);

  return (
    <tbody ref={el}>
      {React.Children.map(children, (child: any) =>
        React.cloneElement(child, { "data-id": child?.key })
      )}
    </tbody>
  );
};

const FaqList: React.FC = () => {
  const router = useRouter();
  const { data, isLoading } = useGetFaqQuery({});
  const [deleteFaq] = useDeleteFaqMutation();
  const [editFaq] = useUpdateFaqOrderMutation();

  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [selectedFaq, setSelectedFaq] = useState<FAQ | null>(null);
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (data?.data) {
      const sortedFaqs = [...data.data].sort(
        (a: FAQ, b: FAQ) => a.orderingIndex - b.orderingIndex
      );
      setFaqs(sortedFaqs);
    }
  }, [data]);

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

  const handleDelete = async (_id: string) => {
    try {
      setDeletingId(_id);
      await deleteFaq(_id).unwrap();
      toast.success("FAQ deleted successfully!");
      setFaqs((prev) => prev.filter((f) => f.id !== _id));
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete FAQ");
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaveOrder = async () => {
    try {
      const payload = {
        body: faqs.map((faq) => ({
          id: faq.id,
          orderingIndex: faq.orderingIndex,
        })),
      };
      await editFaq(payload).unwrap();
      toast.success("FAQ order updated successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update FAQ order");
    }
  };

  const moveFaq = (id: string, direction: "up" | "down") => {
    setFaqs((prev) => {
      const idx = prev.findIndex((f) => f.id === id);
      if (idx === -1) return prev;

      const newFaqs = [...prev];
      if (direction === "up" && idx > 0) {
        [newFaqs[idx - 1], newFaqs[idx]] = [newFaqs[idx], newFaqs[idx - 1]];
      } else if (direction === "down" && idx < prev.length - 1) {
        [newFaqs[idx + 1], newFaqs[idx]] = [newFaqs[idx], newFaqs[idx + 1]];
      }

      return newFaqs.map((item, index) => ({
        ...item,
        orderingIndex: index + 1,
      }));
    });
  };

  const columns = useMemo(
    () => [
      {
        title: "Order Index",
        dataIndex: "orderingIndex",
        width: 120,
        sorter: (a: FAQ, b: FAQ) => a.orderingIndex - b.orderingIndex,
        defaultSortOrder: "ascend" as const,
      },
      // {
      //   title: "Drag",
      //   width: 80,
      //   render: () => (
      //     <span
      //       className="drag-handle select-none"
      //       style={{ cursor: "grab", fontSize: 18 }}
      //     >
      //       ⋮⋮
      //     </span>
      //   ),
      // },
      { title: "Question", dataIndex: "question", width: 300 },
      {
        title: "Answer",
        dataIndex: "answer",
        width: 520,
        render: (html: string) => (
          <div
            className="prose max-w-none text-sm dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ),
      },
      {
        title: "Action",
        width: 220,
        fixed: "right" as const,
        render: (_: any, record: FAQ) => (
          <Space size="middle">
            <Button
              icon={<ArrowUpOutlined />}
              onClick={() => moveFaq(record.id, "up")}
              disabled={faqs[0]?.id === record.id}
            />
            <Button
              icon={<ArrowDownOutlined />}
              onClick={() => moveFaq(record.id, "down")}
              disabled={faqs[faqs.length - 1]?.id === record.id}
            />
            <Button
              icon={<EditOutlined />}
              aria-label="Edit FAQ"
              style={{
                backgroundColor: "#FFA600",
                color: "#000",
                border: "none",
              }}
              onClick={() => {
                setSelectedFaq(record);
                setEditModalVisible(true);
              }}
            />
            <Button
              icon={<DeleteOutlined />}
              aria-label="Delete FAQ"
              style={{
                backgroundColor: "#FFA600",
                color: "#000",
                border: "none",
              }}
              danger
              loading={deletingId === record.id}
              onClick={() => handleDelete(record.id)}
            />
          </Space>
        ),
      },
    ],
    [faqs, deletingId, handleDelete]
  );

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
          <h2 className="text-[16px] font-bold text-gray-800 dark:text-gray-100">
            FAQ List
          </h2>
          <div className="flex gap-2">
            <Button
              type="primary"
              icon={<PlusOutlined />}
              style={{ backgroundColor: "#FFA600", border: "none", color: "black" }}
              onClick={() => router.push("/dashboard/addFaq")}
            >
              Add FAQ
            </Button>
            <Button type="default" onClick={handleSaveOrder}>
              Save Order
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table
            dataSource={faqs}
            columns={columns}
            rowKey="id"
            loading={isLoading}
            pagination={false}
            scroll={{ x: true }}
            bordered
            components={{
              body: {
                wrapper: (props: any) => (
                  <SortableWrapper list={faqs} setList={setFaqs}>
                    {props.children}
                  </SortableWrapper>
                ),
                row: (props: any) => <tr {...props} />,
              },
            }}
          />
        </div>

        {selectedFaq && (
          <FaqEditModal
            visible={isEditModalVisible}
            faq={selectedFaq}
            onClose={() => {
              setEditModalVisible(false);
              setSelectedFaq(null);
            }}
            onSave={() => setSelectedFaq(null)}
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

export default FaqList;
