/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Table,
  Space,
  Button,
  ConfigProvider,
  theme as antdTheme,
  Spin,
} from "antd";
import {
  EditOutlined,
  PlusOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from "@ant-design/icons";
import { Trash2 } from "lucide-react";
import SortableJS from "sortablejs";
import SubscriptionEditModal from "./RuleModal";
import { useRouter } from "next/navigation";
import {
  useDeleteRuleMutation,
  useGetRuleQuery,
  useUpdateRulesOrderMutation,

} from "@/redux/service/auth/rule/ruleApi";
import { toast } from "sonner";

interface SubscriptionRule {
  id: string;
  rule: string;
  orderingIndex: number;
  createdAt?: string;
  updatedAt?: string;
}

const SortableWrapper: React.FC<{
  list: SubscriptionRule[];
  setList: (newList: SubscriptionRule[]) => void;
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

const SubscriptionList: React.FC = () => {
  const router = useRouter();
  const { data, isLoading } = useGetRuleQuery({});
  const [deleteRule] = useDeleteRuleMutation();
  const [reorderRules] = useUpdateRulesOrderMutation();

  const [rules, setRules] = useState<SubscriptionRule[]>([]);
  const [selectedRule, setSelectedRule] = useState<SubscriptionRule | null>(
    null
  );
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (data?.success) {
      const sorted = [...data.data].sort(
        (a: SubscriptionRule, b: SubscriptionRule) =>
          a.orderingIndex - b.orderingIndex
      );
      setRules(sorted);
    }
  }, [data]);

  // Detect theme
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

  const handleDelete = async (id: string) => {
    try {
      setLoadingId(id);
      await deleteRule(id).unwrap();
      toast.success("Rule deleted successfully");
      setRules((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete rule");
    } finally {
      setLoadingId(null);
    }
  };

  const handleSaveOrder = async () => {
    try {
      const payload = {
        body: rules.map((r) => ({
          id: r.id,
          orderingIndex: r.orderingIndex,
        })),
      };
      await reorderRules(payload).unwrap();
      toast.success("Rules reordered successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to reorder rules");
    }
  };

  const moveRule = (id: string, direction: "up" | "down") => {
    setRules((prev) => {
      const idx = prev.findIndex((r) => r.id === id);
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

  const columns = useMemo(
    () => [
      {
        title: "Order Index",
        dataIndex: "orderingIndex",
        width: 120,
        sorter: (a: SubscriptionRule, b: SubscriptionRule) =>
          a.orderingIndex - b.orderingIndex,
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
      { title: "Subscription Rule", dataIndex: "rule", width: 420 },
      {
        title: "Created At",
        dataIndex: "createdAt",
        render: (date: string) =>
          date ? new Date(date).toLocaleDateString() : "—",
        width: 160,
      },
      {
        title: "Action",
        width: 220,
        fixed: "right" as const,
        render: (_: any, record: SubscriptionRule) => (
          <Space size="middle">
            <Button
              icon={<ArrowUpOutlined />}
              onClick={() => moveRule(record.id, "up")}
              disabled={rules[0]?.id === record.id}
            />
            <Button
              icon={<ArrowDownOutlined />}
              onClick={() => moveRule(record.id, "down")}
              disabled={rules[rules.length - 1]?.id === record.id}
            />
            <Button
              aria-label="Edit rule"
              icon={<EditOutlined />}
              style={{
                backgroundColor: "#FFA600",
                color: "#000",
                border: "none",
              }}
              onClick={() => {
                setSelectedRule(record);
                setEditModalVisible(true);
              }}
            />
            <Button
              aria-label="Delete rule"
              icon={<Trash2 size={18} />}
              style={{
                backgroundColor: "#FFA600",
                color: "#000",
                border: "none",
              }}
              danger
              onClick={() => handleDelete(record.id)}
              loading={loadingId === record.id}
            />
          </Space>
        ),
      },
    ],
    [rules, loadingId]
  );

  if (isLoading) return <Spin tip="Loading subscription rules..." />;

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
            All Subscription Rules
          </h2>
          <div className="flex gap-2">
            <Button
              type="primary"
              icon={<PlusOutlined />}
              style={{ backgroundColor: "#FFA600", border: "none", color: "black" }}
              onClick={() => router.push("/dashboard/addRules")}
            >
              Add Rule
            </Button>
            <Button type="default" onClick={handleSaveOrder}>
              Save Order
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table
            dataSource={rules}
            columns={columns}
            rowKey="id"
            pagination={false}
            scroll={{ x: true }}
            bordered
            components={{
              body: {
                wrapper: (props: any) => (
                  <SortableWrapper list={rules} setList={setRules}>
                    {props.children}
                  </SortableWrapper>
                ),
                row: (props: any) => <tr {...props} />,
              },
            }}
          />
        </div>

        {selectedRule && (
          <SubscriptionEditModal
            visible={isEditModalVisible}
            rule={selectedRule}
            onClose={() => {
              setEditModalVisible(false);
              setSelectedRule(null);
            }}
            onSave={() => setSelectedRule(null)}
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

export default SubscriptionList;
