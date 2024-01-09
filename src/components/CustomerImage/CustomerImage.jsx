import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PlusOutlined } from "@ant-design/icons";
import {
  Table,
  Button,
  Space,
  Modal,
  Form,
  Input,
  Image,
  Tabs,
  Upload,
} from "antd";
import {
  fetchAllCustomerImages,
  createCustomerImage,
  updateCustomerImage,
  deleteCustomerImage,
} from "../../features/customerImage/customerImageSlice";

import { HOST } from "../../appConsts";
import axios from "axios";

const API_URL = `${HOST}/api/uploadImage/`;
const { TabPane } = Tabs;

const CustomerImage = () => {
  const [form] = Form.useForm();
  const [createForm] = Form.useForm();
  const dispatch = useDispatch();
  const customerImages = useSelector(
    (state) => state.customerImages.customerImages
  );
  const { isLoading } = useSelector((state) => state.customerImages.isLoading);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [currentCustomerImage, setCurrentCustomerImage] = useState(null);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [variationArray, setVariationArray] = useState([]);
  const [inventory, setInventory] = useState(0);
  const [fileList, setFileList] = useState([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");

  // console.log(isLoading);

  useEffect(() => {
    dispatch(fetchAllCustomerImages());
  }, [dispatch]);

  console.log(customerImages);

  useEffect(() => {
    const totalQuantity = variationArray.reduce((accumulator, item) => {
      return accumulator + item.quantity;
    }, 0);

    setInventory(totalQuantity);
  }, [variationArray]);
  useEffect(() => {
    form.setFieldsValue(currentCustomerImage);
  }, [currentCustomerImage, form]);

  const handleUploadChange = async (e) => {
    setFileList(e.fileList);
    if (e.file) {
      const fileData = e.fileList[0].originFileObj;
      const formData = new FormData();
      formData.append("image", fileData);
      const response = await axios.post(API_URL, formData);
      setImageUrl(response.data.imgeUrl);
    }
  };
  const getBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const handleCancel = () => setPreviewOpen(false);

  const handlePreview = async (file) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj);
    }
    setPreviewImage(file.url || file.preview);
    setPreviewOpen(true);
    setPreviewTitle(
      file.name || file.url.substring(file.url.lastIndexOf("/") + 1)
    );
  };

  const handleUpdateModalOpen = async (customerImage) => {
    setCurrentCustomerImage(customerImage);
    setImageUrl(""); // Reset the imageUrl
    setFileList([]); // Reset the fileList
    setUpdateModalVisible(true);
  };

  const handleUpdateModalClose = () => {
    setCurrentCustomerImage(null);
    setUpdateModalVisible(false);
  };
  const handleCreateModalOpen = () => {
    setCreateModalVisible(true);
  };

  const handleCreateModalClose = () => {
    createForm.resetFields();
    setCreateModalVisible(false);
    setVariationArray([]);
    setFileList([]);
  };

  const handleUpdate = (updatedData) => {
    let check = {
      ...updatedData,
      id: currentCustomerImage._id,
      customerImage: imageUrl,
    };
    dispatch(updateCustomerImage(check));
    handleUpdateModalClose();
  };
  const handleDelete = (customerImageId) => {
    Modal.confirm({
      title: "Confirm Delete",
      content: "Are you sure you want to delete this product?",
      onOk: () => {
        dispatch(deleteCustomerImage(customerImageId));
      },
    });
  };

  const handleCreate = (newData) => {
    const isFormValid = createForm.validateFields();

    if (isFormValid) {
      let check = {
        ...newData,
        customerImages: imageUrl,
        //user: "64c75bcf2c9ca3d9c4aeb182",
      };
      // console.log(check);
      dispatch(createCustomerImage(check));
      handleCreateModalClose();
    }
  };

  const columns = [
    {
      title: "Heading",
      dataIndex: "heading",
      key: "heading",
    },
    {
      title: "SubHeading",
      dataIndex: "subHeading",
      key: "subHeading",
    },
    {
      title: "Customer Image",
      dataIndex: "customerImage",
      key: "customerImage",
      width: 150,
      render: (text) => {
        return <Image width={100} src={`${HOST}/${text}`} />;
      },
    },
    {
      title: "Actions",
      dataIndex: "_id",
      key: "actions",
      render: (customerImageId, record) => (
        <Space size="small">
          <Button onClick={() => handleUpdateModalOpen(record)}>Edit</Button>
          <Button onClick={() => handleDelete(customerImageId)}>Delete</Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="container mx-auto mt-8 ">
      <h1 className="text-2xl font-bold mb-4">Customer Images List</h1>
      <Button className="flex justify-end" onClick={handleCreateModalOpen}>
        Create CustomerImage
      </Button>
      <Table
        columns={columns}
        dataSource={customerImages ? customerImages : []}
        loading={isLoading}
        rowKey="_id"
        scroll={{ x: 600 }}
      />
      {/* ==================Update CustomerImage============== */}
      <Modal
        title="Update Product"
        open={updateModalVisible}
        onCancel={handleUpdateModalClose}
        footer={null}
      >
        <Form
          onFinish={handleUpdate}
          initialValues={currentCustomerImage}
          form={form}
        >
          <Form.Item
            label="Heading"
            name="heading"
            rules={[{ required: true, message: "Please enter user name" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Sub Heading"
            name="subHeading"
            rules={[{ required: true, message: "Please enter subHeading" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item label="Upload" valuePropName="fileList">
            <Upload
              onChange={handleUploadChange}
              listType="picture-card"
              beforeUpload={() => false}
              fileList={fileList}
              onPreview={handlePreview}
            >
              <div>
                <PlusOutlined />
                <div style={{ marginTop: 8 }}>Upload</div>
              </div>
            </Upload>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <Button
                type="default"
                onClick={handleCreateModalClose}
                style={{ marginRight: 8 }}
              >
                Cancel
              </Button>
              <Button type="default" htmlType="submit">
                Update
              </Button>
            </div>
          </Form.Item>
        </Form>
      </Modal>

      {/* ==================Create CustomerImage============== */}

      <Modal
        title="Create CustomerImage"
        open={createModalVisible}
        onCancel={handleCreateModalClose}
        footer={null}
        maskClosable={false}
      >
        <Form
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          onFinish={handleCreate}
          form={createForm}
          encType="multipart/form-data"
        >
          <Tabs>
            <TabPane tab="Basic Info" key="tab1">
              <Form.Item
                label="Heading"
                name="heading"
                rules={[{ required: true, message: "Please enter user name" }]}
              >
                <Input />
              </Form.Item>
              <Form.Item
                label="SubHeading"
                name="subHeading"
                rules={[{ required: true, message: "Please enter user name" }]}
              >
                <Input />
              </Form.Item>
              {/* <Form.Item name="status" valuePropName="checked">
                <Checkbox>Active</Checkbox>
              </Form.Item> */}
              <Form.Item label="Upload" valuePropName="fileList">
                <Upload
                  onChange={handleUploadChange}
                  listType="picture-card"
                  beforeUpload={() => false}
                  fileList={fileList}
                  onPreview={handlePreview}
                >
                  <div>
                    <PlusOutlined />
                    <div style={{ marginTop: 8 }}>Upload</div>
                  </div>
                </Upload>
              </Form.Item>
              <Modal
                open={previewOpen}
                title={previewTitle}
                footer={null}
                onCancel={handleCancel}
              >
                <img
                  alt="example"
                  style={{
                    width: "100%",
                  }}
                  src={previewImage}
                />
              </Modal>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <Button
                  type="default"
                  onClick={handleCreateModalClose}
                  style={{ marginRight: 8 }}
                >
                  Cancel
                </Button>
                <Button type="default" htmlType="submit">
                  Create
                </Button>
              </div>
            </TabPane>
          </Tabs>
        </Form>
      </Modal>
    </div>
  );
};

export default CustomerImage;
