/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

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
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import ProductEditModal from "./EditProduct";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  useGetProductQuery,
  useDeleteProductMutation,
  useUpdateProductOrderMutation,
} from "@/redux/service/auth/product/ProductApi";

// Extend dayjs with timezone plugins
dayjs.extend(utc);
dayjs.extend(timezone);

interface Product {
  id: string;
  date: string;
  name: string;
  monthlyAvg: number;
  dailyAvg: number;
  equityStopLoss: number;
  avgTradeLength: string;
  description: string;
  orderingIndex?: number;
}

interface SortableWrapperProps {
  list: Product[];
  setList: (newList: Product[]) => void;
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

const ProductList: React.FC = () => {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);

  const { data, isLoading, isError } = useGetProductQuery({});
  const [deleteProduct] = useDeleteProductMutation();
  const [resoderProducts] = useUpdateProductOrderMutation();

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
      const sorted = [...data.data].sort(
        (a: Product, b: Product) =>
          (a.orderingIndex ?? 0) - (b.orderingIndex ?? 0)
      );
      setProducts(sorted);
    } else if (isError) {
      toast.error("Failed to fetch products.");
    }
  }, [data, isError]);

  const handleDelete = async (id: string) => {
    try {
      setDeletingId(id);
      await deleteProduct(id).unwrap();
      setProducts((prev) => prev.filter((p) => p.id !== id));
      toast.success("Product deleted successfully.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete product.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaveOrder = async () => {
    try {
      const payload = {
        body: products.map((p) => ({ id: p.id, orderingIndex: p.orderingIndex })),
      };
      await resoderProducts(payload).unwrap();
      toast.success("Product order updated successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update product order");
    }
  };

  const moveProduct = (id: string, direction: "up" | "down") => {
    setProducts((prev) => {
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

  const handleUpdate = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
    setEditModalVisible(false);
    setSelectedProduct(null);
  };

  const columns = useMemo(
    () => [
      {
        title: "Order",
        dataIndex: "orderingIndex",
        width: 80,
        sorter: (a: Product, b: Product) =>
          (a.orderingIndex ?? 0) - (b.orderingIndex ?? 0),
        defaultSortOrder: "ascend" as const,
      },
      {
        title: "Date",
        dataIndex: "date",
        render: (date: string) =>
          dayjs(date).tz(dayjs.tz.guess()).format("DD, MMM YYYY"), // ✅ Local timezone
        width: 150,
      },
      { title: "Product Name", dataIndex: "name", width: 200 },
      {
        title: "Monthly Avg",
        dataIndex: "monthlyAvg",
        render: (val: number) => `${val}%`,
        width: 120,
      },
      {
        title: "Daily Avg",
        dataIndex: "dailyAvg",
        render: (val: number) => `${val}%`,
        width: 120,
      },
      {
        title: "Equity Stop Loss",
        dataIndex: "equityStopLoss",
        render: (val: number) => `${val}%`,
        width: 150,
      },
      { title: "Avg Trade Length", dataIndex: "avgTradeLength", width: 150 },
      {
        title: "Description",
        dataIndex: "description",
        render: (text: string) => (
          <div
            className={"prose max-w-none text-sm dark:prose-invert"}
            dangerouslySetInnerHTML={{ __html: text }}
          />
        ),
        width: 300,
      },
      {
        title: "Action",
        render: (_: any, record: Product) => (
          <Space size="middle">
            <Button
              icon={<ArrowUpOutlined />}
              onClick={() => moveProduct(record.id, "up")}
              disabled={products[0]?.id === record.id}
            />
            <Button
              icon={<ArrowDownOutlined />}
              onClick={() => moveProduct(record.id, "down")}
              disabled={products[products.length - 1]?.id === record.id}
            />
            <Button
              aria-label="Edit product"
              icon={<EditOutlined />}
              style={{ backgroundColor: "#FFA600", color: "#000", border: "none" }}
              onClick={() => {
                setSelectedProduct(record);
                setEditModalVisible(true);
              }}
            />
            <Button
              aria-label="Delete product"
              icon={<DeleteOutlined />}
              style={{ backgroundColor: "#FFA600", color: "#000", border: "none" }}
              danger
              loading={deletingId === record.id}
              onClick={() => handleDelete(record.id)}
            />
          </Space>
        ),
        width: 200,
        fixed: "right" as const,
      },
    ],
    [products, deletingId, handleDelete]
  );

  if (isLoading) return <Spin tip="Loading products..." />;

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
        <div className="flex justify-between items-center mb-4 gap-4">
          <h2 className="text-[16px] font-bold text-gray-800 dark:text-gray-100">
            Product List
          </h2>
          <div className="flex gap-2">
            <Button
              type="primary"
              icon={<PlusOutlined />}
              style={{ backgroundColor: "#FFA600", border: "none", color: "black" }}
              onClick={() => router.push("/dashboard/addProduct")}
            >
              Add Product
            </Button>
            <Button type="default" onClick={handleSaveOrder}>
              Save Order
            </Button>
          </div>
        </div>

        <Table
          dataSource={products}
          columns={columns}
          rowKey="id"
          pagination={false}
          scroll={{ x: true }}
          bordered
          size="middle"
          components={{
            body: {
              wrapper: (props: any) => (
                <SortableWrapper list={products} setList={setProducts}>
                  {props.children}
                </SortableWrapper>
              ),
              row: (props: any) => <tr {...props} />,
            },
          }}
        />

        {selectedProduct && (
          <ProductEditModal
            visible={isEditModalVisible}
            product={selectedProduct}
            onClose={() => {
              setEditModalVisible(false);
              setSelectedProduct(null);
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

export default ProductList;
