/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import "antd/dist/reset.css";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Table,
  Space,
  Button,
  Spin,
  ConfigProvider,
  theme as antdTheme,
} from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from "@ant-design/icons";
import SortableJS from "sortablejs";
import PricingEditModal from "./EditPricing";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  useDeletePricingMutation,
  useGetPricingQuery,
  useUpdatePricingOrderMutation,
  
} from "@/redux/service/auth/price/priceApi";

interface Pricing {
  id: string;
  equityRange: string;
  productType: string;
  subscription: string;
  basePrice: string;
  additionalLicenses: string;
  orderingIndex: number;
}

const SortableWrapper: React.FC<{
  list: Pricing[];
  setList: (newList: Pricing[]) => void;
  children: React.ReactNode;
}> = ({ list, setList, children }) => {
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
      {React.Children.map(children as any, (child: any) =>
        React.cloneElement(child, { "data-id": child?.key })
      )}
    </tbody>
  );
};

const PricingList: React.FC = () => {
  const router = useRouter();
  const [pricing, setPricing] = useState<Pricing[]>([]);
  const [selectedPricing, setSelectedPricing] = useState<Pricing | null>(null);
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);

  const { data, isLoading, isError } = useGetPricingQuery({});
  const [deletePricing] = useDeletePricingMutation();
  const [reorderPricing] = useUpdatePricingOrderMutation();

  // detect dark mode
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

  // fetch and sort pricing
  useEffect(() => {
    if (data?.success) {
      const sorted = [...data.data].sort(
        (a: Pricing, b: Pricing) => a.orderingIndex - b.orderingIndex
      );
      setPricing(sorted);
    } else if (isError) {
      toast.error("Failed to fetch pricing list.");
    }
  }, [data, isError]);

  const handleDelete = async (id: string) => {
    try {
      setDeletingId(id);
      const result = await deletePricing(id).unwrap();

      if (result?.success) {
        setPricing((prev) => prev.filter((p) => p.id !== id));
        toast.success(result?.message || "Pricing deleted successfully!");
      } else {
        toast.error(result?.message || "Failed to delete pricing!");
      }
    } catch (err: any) {
      console.error("Delete error:", err);
      toast.error(err?.data?.message || "Failed to delete pricing.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaveOrder = async () => {
    try {
      const payload = {
        body: pricing.map((p) => ({
          id: p.id,
          orderingIndex: p.orderingIndex,
        })),
      };
      await reorderPricing(payload).unwrap();
      toast.success("Pricing order updated successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update pricing order");
    }
  };

  const movePricing = (id: string, direction: "up" | "down") => {
    setPricing((prev) => {
      const idx = prev.findIndex((p) => p.id === id);
      if (idx === -1) return prev;

      const newList = [...prev];
      if (direction === "up" && idx > 0) {
        [newList[idx - 1], newList[idx]] = [newList[idx], newList[idx - 1]];
      } else if (direction === "down" && idx < prev.length - 1) {
        [newList[idx + 1], newList[idx]] = [newList[idx], newList[idx + 1]];
      }

      return newList.map((item, index) => ({
        ...item,
        orderingIndex: index + 1,
      }));
    });
  };

  const handleUpdate = (updated: Pricing) => {
    setPricing((prev) =>
      prev.map((p) => (p.id === updated.id ? updated : p))
    );
    setEditModalVisible(false);
    setSelectedPricing(null);
  };

  const columns = useMemo(
    () => [
      {
        title: "Order Index",
        dataIndex: "orderingIndex",
        width: 120,
        sorter: (a: Pricing, b: Pricing) => a.orderingIndex - b.orderingIndex,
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
      {
        title: "Equity / Account Range",
        dataIndex: "equityRange",
        key: "equityRange",
        width: 220,
      },
      {
        title: "Product Type",
        dataIndex: "productType",
        key: "productType",
        width: 170,
      },
      {
        title: "Subscription",
        dataIndex: "subscription",
        key: "subscription",
        width: 160,
      },
      {
        title: "Base Price",
        dataIndex: "basePrice",
        key: "basePrice",
        width: 140,
      },
      {
        title: "Additional Licenses / Accounts",
        dataIndex: "additionalLicenses",
        key: "additionalLicenses",
        width: 240,
      },
      {
        title: "Action",
        key: "action",
        fixed: "right" as const,
        width: 220,
        render: (_: any, record: Pricing) => (
          <Space size="middle">
            <Button
              icon={<ArrowUpOutlined />}
              onClick={() => movePricing(record.id, "up")}
              disabled={pricing[0]?.id === record.id}
            />
            <Button
              icon={<ArrowDownOutlined />}
              onClick={() => movePricing(record.id, "down")}
              disabled={pricing[pricing.length - 1]?.id === record.id}
            />
            <Button
              aria-label="Edit pricing"
              icon={<EditOutlined />}
              style={{ backgroundColor: "#FFA600", color: "#000", border: "none" }}
              onClick={() => {
                setSelectedPricing(record);
                setEditModalVisible(true);
              }}
            />
            <Button
              aria-label="Delete pricing"
              icon={<DeleteOutlined />}
              style={{ backgroundColor: "#FFA600", color: "#000", border: "none" }}
              danger
              loading={deletingId === record.id}
              onClick={() => handleDelete(record.id)}
            />
          </Space>
        ),
      },
    ],
    [pricing, deletingId]
  );

  if (isLoading) return <Spin tip="Loading pricing list..." />;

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
            Pricing List
          </h2>
          <div className="flex gap-2">
            <Button
              type="primary"
              icon={<PlusOutlined />}
              style={{ backgroundColor: "#FFA600", border: "none", color: "black" }}
              onClick={() => router.push("/dashboard/addPricing")}
            >
              Add Pricing
            </Button>
            <Button type="default" onClick={handleSaveOrder}>
              Save Order
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table
            dataSource={pricing}
            columns={columns}
            rowKey="id"
            pagination={false}
            scroll={{ x: true }}
            bordered
            components={{
              body: {
                wrapper: (props: any) => (
                  <SortableWrapper list={pricing} setList={setPricing}>
                    {props.children}
                  </SortableWrapper>
                ),
                row: (props: any) => <tr {...props} />,
              },
            }}
          />
        </div>

        {selectedPricing && (
          <PricingEditModal
            visible={isEditModalVisible}
            pricing={selectedPricing}
            onClose={() => {
              setEditModalVisible(false);
              setSelectedPricing(null);
            }}
            onSave={handleUpdate}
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

export default PricingList;
