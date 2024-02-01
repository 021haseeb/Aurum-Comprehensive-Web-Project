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
import { deleteBanner } from "../../features/banner/bannerSlice";
import {
  fetchAllBanners,
  createBanner,
  updateBanner,
} from "../../features/banner/bannerSlice";

import { HOST } from "../../appConsts";
import axios from "axios";
import Checkbox from "antd/es/checkbox/Checkbox";

const API_URL = `${HOST}/api/uploadImage/`;
const { TabPane } = Tabs;

const Banner = () => {
  const [form] = Form.useForm();
  const [createForm] = Form.useForm();
  const dispatch = useDispatch();
  const { banners } = useSelector((state) => state.banners);
  const isLoading = useSelector((state) => state.banners.isLoading);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [currentBanner, setCurrentBanner] = useState(null);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [variationArray, setVariationArray] = useState([]);
  const [inventory, setInventory] = useState(0);
  const [fileList, setFileList] = useState([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");
  useEffect(() => {
    dispatch(fetchAllBanners());
  }, [dispatch]);

  console.log(banners);
  

  useEffect(() => {
    const totalQuantity = variationArray.reduce((accumulator, item) => {
      return accumulator + item.quantity;
    }, 0);

    setInventory(totalQuantity);
  }, [variationArray]);
  useEffect(() => {
    form.setFieldsValue(currentBanner);
  }, [currentBanner, form]);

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

  const handleUpdateModalOpen = async (banner) => {
    setCurrentBanner(banner);
    setImageUrl(""); // Reset the imageUrl
    setFileList([]); // Reset the fileList
    setUpdateModalVisible(true);
  };

  const handleUpdateModalClose = () => {
    setCurrentBanner(null);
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
      id: currentBanner._id,
      bannerImg: imageUrl,
    };

    dispatch(updateBanner(check));
    handleUpdateModalClose();
  };
  const handleDelete = (bannerId) => {
    Modal.confirm({
      title: "Confirm Delete",
      content: "Are you sure you want to delete this product?",
      onOk: () => {
        dispatch(deleteBanner(bannerId));
      },
    });
  };

  const handleCreate = (newData) => {
    let check = {
      ...newData,
      bannerImg: imageUrl,
    };
    dispatch(createBanner(check));
    handleCreateModalClose();
  };

  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Banner Image",
      dataIndex: "bannerImg",
      key: "bannerImg",
      width: 120,
      render: (text) => {
        return <Image width={100} src={`${HOST}/${text}`} />;
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (text) => {
        return <div> {text ? "Active" : "DeActive"}</div>;
      },
    },
    {
      title: "Actions",
      dataIndex: "_id",
      key: "actions",
      render: (bannerId, record) => (
        <Space size="small">
          <Button onClick={() => handleUpdateModalOpen(record)}>Edit</Button>
          <Button onClick={() => handleDelete(bannerId)}>Delete</Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="container mx-auto mt-8 ">
      <h1 className="text-2xl font-bold mb-4">Banner List</h1>
      <Button className="flex justify-end" onClick={handleCreateModalOpen}>
        Create Banner
      </Button>
      <Table
        columns={columns}
        dataSource={banners}
        loading={isLoading}
        rowKey="_id"
        scroll={{ x: 600 }}
      />
      {/* ==================Update Banner============== */}
      <Modal
        title="Update Product"
        open={updateModalVisible}
        onCancel={handleUpdateModalClose}
        footer={null}
      >
        <Form onFinish={handleUpdate} initialValues={currentBanner} form={form}>
          <Form.Item label="Title" name="title">
            <Input />
          </Form.Item>
          <Form.Item label="Description" name="description">
            <Input />
          </Form.Item>
          <Form.Item name="status" valuePropName="checked">
            <Checkbox>Active</Checkbox>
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

      {/* ==================Create Banner============== */}

      <Modal
        title="Create Banner"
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
              <Form.Item label="Title" name="title">
                <Input />
              </Form.Item>
              <Form.Item label="Description" name="description">
                <Input />
              </Form.Item>
              <Form.Item name="status" valuePropName="checked">
                <Checkbox>Active</Checkbox>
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

export default Banner;
