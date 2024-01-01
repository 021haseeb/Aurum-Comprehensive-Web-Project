/* eslint-disable react-hooks/rules-of-hooks */
import React from "react";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Button, Space, Modal, Image, Tabs } from "antd";

function OrderDetailPage() {
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);

  const handleUpdateModalOpen = async (product) => {
    setCurrentProduct(product);
    setUpdateModalVisible(true);
  };
  const dispatch = useDispatch();

  const handleDelete = (productId) => {
    Modal.confirm({
      title: "Confirm Delete",
      content: "Are you sure you want to delete this product?",
      onOk: () => {
        //   dispatch(deleteProduct(productId));
      },
    });
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Category",
      dataIndex: "categoryName",
      key: "categoryName",
    },
    {
      title: "Sub Category",
      dataIndex: "subCategoryName",
      key: "subCategoryName",
    },
    {
      title: "Brand",
      dataIndex: "brand",
      key: "brand",
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
    },
    {
      title: "Inventory",
      dataIndex: "inventory",
      key: "inventory",
    },
    {
      title: "Product Image",
      dataIndex: "images",
      key: "images",
      width: 120,
      render: (text) => {
        return <Image width={100} src={text[0].url} />;
      },
    },
    {
      title: "Actions",
      dataIndex: "_id",
      key: "actions",
      render: (productId, record) => (
        <Space size="small">
          <Button onClick={() => handleUpdateModalOpen(record)}>Edit</Button>
          <Button onClick={() => handleDelete(productId)}>Delete</Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="container mx-auto mt-8">
        <h1 className="text-2xl font-bold mb-4">All Order List</h1>

        <Table columns={columns} dataSource={""} loading={""} rowKey="_id" />
      </div>
    </div>
  );
}

export default OrderDetailPage;
