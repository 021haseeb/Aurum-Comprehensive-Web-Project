import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Select from "../components/select/Select";
import { fetchStatus } from "../features/status/statusSlice";
import { fetchAllUser } from "../features/auth/authSlice";
import { Table, Button, Space, Modal, Form } from "antd";
import { toast } from "react-toastify";

import {
  fetchOrders,
 fetchOrdersByUser,
  updateOrderStatus,
  deleteOrder,
} from "../features/order/orderSlice";

// import { HOST } from "../appConsts";

const OrderList = () => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const customerImages = useSelector(
    (state) => state.customerImages.customerImages
  );
  const { orders, isLoading } = useSelector((state) => state.orders);
  const { users } = useSelector((state) => state.auth);
  const { status: ArrayOfStatus } = useSelector((state) => state.status);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [status, setStatus] = useState("");

  // console.log(isLoading);

  useEffect(() => {
    dispatch(fetchOrders());
    dispatch(fetchStatus());
    dispatch(fetchAllUser());
  }, [dispatch]);

  console.log(customerImages);

  // useEffect(() => {
  //   form.setFieldsValue(currentRecord);
  // }, [currentRecord, form]);

  const handleUpdateModalOpen = async (record) => {
    debugger;
    setCurrentRecord(record);
    setStatus(record.status);
    setUpdateModalVisible(true);
  };

  const handleUpdateModalClose = () => {
    setCurrentRecord(null);
    setUpdateModalVisible(false);
  };

  const handleUpdate = (updatedData) => {
    let updateData = {
      ...updatedData,
      orderId: currentRecord._id,
    };
    dispatch(updateOrderStatus(updateData)).then((data) =>
      toast.success(data.payload.message)
    );
    handleUpdateModalClose();
  };
  const handleDelete = (orderId) => {
    debugger;
    Modal.confirm({
      title: "Confirm Delete",
      content: "Are you sure you want to delete this product?",
      onOk: () => {
        dispatch(deleteOrder(orderId));
      },
    });
  };

  const columns = [
    {
      title: "Order Id",
      dataIndex: "_id",
      key: "_id",
    },
    {
      title: "User Name",
      dataIndex: "userName",
      key: "userName",
    },

    {
      title: "Status",
      dataIndex: "status",
      key: "status",
    },

    {
      title: "Card Holder Name",
      dataIndex: "cardHolderName",
      key: "cardHolderName",
    },
    {
      title: "Order Date",
      dataIndex: "orderDate",
      key: "orderDate",
    },
    {
      title: "Total Price",
      dataIndex: "totalPrice",
      key: "totalPrice",
    },
    {
      title: "Total Quantity",
      dataIndex: "totalQuantity",
      key: "totalQuantity",
    },
    // {
    //   title: "Customer Image",
    //   dataIndex: "customerImage",
    //   key: "customerImage",
    //   width: 150,
    //   render: (text) => {
    //     return <Image width={100} src={`${HOST}/${text}`} />;
    //   },
    // },
    {
      title: "Actions",
      dataIndex: "_id",
      key: "actions",
      render: (orderId, record) => (
        <Space size="small">
          <Button onClick={() => handleUpdateModalOpen(record)}>Edit</Button>
          <Button onClick={() => handleDelete(orderId)}>Delete</Button>
        </Space>
      ),
    },
  ];

  const handleChangeStatus = (value) => {
    if (!value) {
      setStatus(undefined);
    } else {
      setStatus(value);
    }
    debugger;
  };

  const handleChangeForStatus = (e) => {
debugger

  }

  return (
    <div className="container mx-auto mt-8 ">
      <h1 className="text-2xl font-bold mb-4">Order List</h1>
      <div className="flex mb-4">
        <Select
          array={users}
          placeholder="Select User"
          width={"20%"}
          onChange={(e) =>
            e ? dispatch(fetchOrdersByUser(e)) : dispatch(fetchOrders())
          }
        />
          <Select
              array={ArrayOfStatus}
              placeholder="Select Status"
              optionValue="name"
              width='20%'
              onChange={handleChangeForStatus}
            />
      </div>
      <Table
        columns={columns}
        dataSource={orders ? orders : []}
        loading={isLoading}
        rowKey="_id"
        scroll={{ x: 600 }}
      />
      {/* ==================Update Status============== */}
      <Modal
        title="Update Product Status"
        open={updateModalVisible}
        onCancel={handleUpdateModalClose}
        footer={null}
      >
        <Form onFinish={handleUpdate} initialValues={currentRecord} form={form}>
          <Form.Item
            label="Status"
            name="status"
            rules={[{ required: true, message: "Please Select Status" }]}
          >
            <Select
              array={ArrayOfStatus}
              placeholder="Select Status"
              valueForSelect={status}
              optionValue="name"
              onChange={handleChangeStatus}
            />
          </Form.Item>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <Button
              type="default"
              onClick={handleUpdateModalClose}
              style={{ marginRight: 8 }}
            >
              Cancel
            </Button>
            <Button type="default" htmlType="submit">
              Update
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default OrderList;
