/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useRef, useState } from "react";
import { Table, Button, ConfigProvider, theme as antdTheme } from "antd";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import { Trash2 } from "lucide-react";
import SortableJS from "sortablejs";
import { toast } from "sonner";
import {
  useGetDropDownQuery,
  useDeleteDropdownMutation,
  useUpdateDropDownMutation,
} from "@/redux/service/auth/user/userApi";

interface DropdownItem {
  id: string;
  value: string;
  orderIndex: number;
  fildType: "EA" | "BROKER" | "SERVER";
}

interface SortableWrapperProps {
  list: DropdownItem[];
  setList: (newList: DropdownItem[]) => void;
  children: React.ReactNode;
}

const SortableWrapper: React.FC<SortableWrapperProps> = ({ list, setList, children }) => {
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
            orderIndex: idx + 1,
          }))
        );
      },
    });

    return () => sortable.destroy();
  }, [list, setList]);

  const validChildren = React.Children.toArray(children).filter(
    (child): child is React.ReactElement => React.isValidElement(child)
  );

  return (
    <tbody ref={el}>
      {validChildren.map((child) =>
        React.cloneElement(child, { "data-id": child.key as string })
      )}
    </tbody>
  );
};

const DropdownDataList: React.FC = () => {
  const [isDark, setIsDark] = useState(false);
  const [brokers, setBrokers] = useState<DropdownItem[]>([]);
  const [eas, setEAs] = useState<DropdownItem[]>([]);
  const [servers, setServers] = useState<DropdownItem[]>([]);

  const [deleteDropdown] = useDeleteDropdownMutation();
  const [updateDropdownOrder] = useUpdateDropDownMutation();

  const { data, isLoading, isError, refetch } = useGetDropDownQuery({});

  useEffect(() => {
    if (data?.user) {
      const brokerList = data.user
        .filter((item: any) => item.fildType === "BROKER")
        .map((item: any) => ({
          id: item.id,
          value: item.fieldValue,
          orderIndex: item.orderIndex ?? 0,
          fildType: "BROKER" as const,
        }))
        .sort((a: any, b: any) => a.orderIndex - b.orderIndex);

      const eaList = data.user
        .filter((item: any) => item.fildType === "EA")
        .map((item: any) => ({
          id: item.id,
          value: item.fieldValue,
          orderIndex: item.orderIndex ?? 0,
          fildType: "EA" as const,
        }))
        .sort((a: any, b: any) => a.orderIndex - b.orderIndex);

      const serverList = data.user
        .filter((item: any) => item.fildType === "SERVER")
        .map((item: any) => ({
          id: item.id,
          value: item.fieldValue,
          orderIndex: item.orderIndex ?? 0,
          fildType: "SERVER" as const,
        }))
        .sort((a: any, b: any) => a.orderIndex - b.orderIndex);

      setBrokers(brokerList);
      setEAs(eaList);
      setServers(serverList);
    }
  }, [data]);

  // Detect dark mode
  useEffect(() => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;

    const update = () => setIsDark(root.classList.contains("dark"));
    update();

    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["class", "data-theme"] });
    return () => observer.disconnect();
  }, []);

  const moveItem = (type: "broker" | "ea" | "server", id: string, direction: "up" | "down") => {
    const list = type === "broker" ? brokers : type === "ea" ? eas : servers;
    const setList = type === "broker" ? setBrokers : type === "ea" ? setEAs : setServers;

    const idx = list.findIndex((i) => i.id === id);
    if (idx === -1) return;

    const newList = [...list];
    if (direction === "up" && idx > 0) {
      [newList[idx - 1], newList[idx]] = [newList[idx], newList[idx - 1]];
    } else if (direction === "down" && idx < list.length - 1) {
      [newList[idx + 1], newList[idx]] = [newList[idx + 1], newList[idx]];
    }

    setList(newList.map((item, index) => ({ ...item, orderIndex: index + 1 })));
  };

  const handleDelete = async (type: "broker" | "ea" | "server", id: string) => {
    try {
      await deleteDropdown(id).unwrap();
      if (type === "broker") setBrokers((prev) => prev.filter((p) => p.id !== id));
      else if (type === "ea") setEAs((prev) => prev.filter((p) => p.id !== id));
      else setServers((prev) => prev.filter((p) => p.id !== id));

      toast.success(`${type === "broker" ? "Broker" : type === "ea" ? "EA" : "Server"} deleted`);
      refetch();
    } catch {
      toast.error("Failed to delete item");
    }
  };

  const handleSaveOrder = async (type: "broker" | "ea" | "server") => {
    const list = type === "broker" ? brokers : type === "ea" ? eas : servers;
    try {
      for (const item of list) {
        const payload = {
          body: {
            itemId: item.id,
            newOrderIndex: item.orderIndex,
            fildType: item.fildType,
          },
        };
        await updateDropdownOrder(payload).unwrap();
      }
      toast.success(`${type === "broker" ? "Broker" : type === "ea" ? "EA" : "Server"} order updated successfully`);
      refetch();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update order");
    }
  };

  const getColumns = (type: "broker" | "ea" | "server") => [
    {
      title: "Order",
      dataIndex: "orderIndex",
      width: 80,
      render: (_: any, __: any, index: number) => (
        <span className="drag-handle cursor-move">{index + 1}</span>
      ),
    },
    {
      title: "Name",
      dataIndex: "value",
      render: (value: string) => <span>{value}</span>,
    },
    {
      title: "Action",
      width: 160,
      render: (_: any, record: DropdownItem) => (
        <div className="flex gap-1">
          <Button
            icon={<ArrowUpOutlined />}
            onClick={() => moveItem(type, record.id, "up")}
            disabled={
              (type === "broker" ? brokers[0] : type === "ea" ? eas[0] : servers[0])?.id === record.id
            }
          />
          <Button
            icon={<ArrowDownOutlined />}
            onClick={() => moveItem(type, record.id, "down")}
            disabled={
              (type === "broker" ? brokers.at(-1) : type === "ea" ? eas.at(-1) : servers.at(-1))?.id === record.id
            }
          />
          <Button
            danger
            type="primary"
            icon={<Trash2 size={16} />}
            onClick={() => handleDelete(type, record.id)}
          />
        </div>
      ),
    },
  ];

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading dropdown data</div>;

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
      <div className="rounded-xl space-y-10">
        {/* Brokers */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[16px] font-bold text-gray-800 dark:text-gray-100">
              Broker Dropdown
            </h2>
            <Button type="default" onClick={() => handleSaveOrder("broker")}>
              Save Order
            </Button>
          </div>
          <Table
            dataSource={brokers}
            columns={getColumns("broker")}
            rowKey="id"
            pagination={false}
            bordered
            size="middle"
            components={{
              body: {
                wrapper: (props: any) => (
                  <SortableWrapper list={brokers} setList={setBrokers}>
                    {props.children}
                  </SortableWrapper>
                ),
              },
            }}
          />
        </div>

        {/* EAs */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[16px] font-bold text-gray-800 dark:text-gray-100">
              EA Dropdown
            </h2>
            <Button type="default" onClick={() => handleSaveOrder("ea")}>
              Save Order
            </Button>
          </div>
          <Table
            dataSource={eas}
            columns={getColumns("ea")}
            rowKey="id"
            pagination={false}
            bordered
            size="middle"
            components={{
              body: {
                wrapper: (props: any) => (
                  <SortableWrapper list={eas} setList={setEAs}>
                    {props.children}
                  </SortableWrapper>
                ),
              },
            }}
          />
        </div>

        {/* Servers */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[16px] font-bold text-gray-800 dark:text-gray-100">
              Server Dropdown
            </h2>
            <Button type="default" onClick={() => handleSaveOrder("server")}>
              Save Order
            </Button>
          </div>
          <Table
            dataSource={servers}
            columns={getColumns("server")}
            rowKey="id"
            pagination={false}
            bordered
            size="middle"
            components={{
              body: {
                wrapper: (props: any) => (
                  <SortableWrapper list={servers} setList={setServers}>
                    {props.children}
                  </SortableWrapper>
                ),
              },
            }}
          />
        </div>
      </div>

      <style jsx global>{`
        .drag-handle {
          cursor: grab;
        }
        .drag-handle:active {
          cursor: grabbing;
        }
      `}</style>
    </ConfigProvider>
  );
};

export default DropdownDataList;
