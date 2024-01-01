import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PlusOutlined } from "@ant-design/icons";
import { HOST } from "./../../appConsts";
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
  InputNumber,
  Switch,
} from "antd";
import { deleteTestimonial } from "../../features/testimonial/testimonialSlice";
import {
  fetchAllTestimonials,
  createTestimonial,
  updateTestimonial,
} from "../../features/testimonial/testimonialSlice";
import axios from "axios";
import TextArea from "antd/es/input/TextArea";
const API_URL = `${HOST}/api/uploadImage/`;
const { TabPane } = Tabs;

const Testimonial = () => {
  const [form] = Form.useForm();
  const [createForm] = Form.useForm();
  const dispatch = useDispatch();
  const testimonials = useSelector((state) => state.testimonials);

  const isLoading = useSelector((state) => state.testimonials.isLoading);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(null);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [fileList, setFileList] = useState([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");
  useEffect(() => {
    dispatch(fetchAllTestimonials());
  }, [dispatch]);

  console.log(testimonials);

  useEffect(() => {
    form.setFieldsValue(currentTestimonial);
  }, [currentTestimonial, form]);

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

  const handleUpdateModalOpen = async (testimonial) => {
    setCurrentTestimonial(testimonial);
    setImageUrl(""); // Reset the imageUrl
    setFileList([]); // Reset the fileList
    setUpdateModalVisible(true);
  };

  const handleUpdateModalClose = () => {
    setCurrentTestimonial(null);
    setUpdateModalVisible(false);
  };
  const handleCreateModalOpen = () => {
    setCreateModalVisible(true);
  };

  const handleCreateModalClose = () => {
    createForm.resetFields();
    setCreateModalVisible(false);
    setFileList([]);
  };

  const handleUpdate = (updatedData) => {
    let check = {
      ...updatedData,
      id: currentTestimonial._id,
      profile: imageUrl,
    };
    
    dispatch(updateTestimonial(check));
    handleUpdateModalClose();
  };
  const handleDelete = (testimonialId) => {
    Modal.confirm({
      title: "Confirm Delete",
      content: "Are you sure you want to delete this product?",
      onOk: () => {
        dispatch(deleteTestimonial(testimonialId));
      },
    });
  };

  const handleCreate = (newData) => {
    // Check if all required fields are filled
    const isFormValid = createForm.validateFields();

    if (isFormValid) {
      // If form is valid, dispatch your create action
      let check = {
        ...newData,
        rating: 2,
        profile: imageUrl,
      };
      dispatch(createTestimonial(check));
      handleCreateModalClose();
      setPreviewImage("");
    }
  };

  const columns = [
    {
      title: "Profile",
      dataIndex: "profile",
      key: "profile",
      width: 120,
      render: (text) => {
        return <Image width={50} src={`${HOST}/${text}`} />;
      },
    },
    {
      title: "User Name",
      dataIndex: "username",
      key: "username",
    },
    {
      title: "Designation",
      dataIndex: "designation",
      key: "designation",
    },
    {
      title: "Comment",
      dataIndex: "comment",
      key: "comment",
      width: 500,
    },
    {
      title: "Rating",
      dataIndex: "rating",
      key: "rating",
      render: (text) => {
        return <div>{text}</div>;
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",

      render: (text) => {
        return <div> {text ? "Active" : "Deactive"}</div>;
      },
    },
    {
      title: "Actions",
      dataIndex: "_id",
      key: "actions",
      render: (testimonialId, record) => (
        <Space size="small">
          <Button onClick={() => handleUpdateModalOpen(record)}>Edit</Button>
          <Button onClick={() => handleDelete(testimonialId)}>Delete</Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="container mx-auto mt-8 ">
      <h1 className="text-2xl font-bold mb-4">Testimonial List</h1>
      <Button className="flex justify-end" onClick={handleCreateModalOpen}>
        Create Testimonial
      </Button>
      <Table
        columns={columns}
        dataSource={testimonials.testimonials ? testimonials.testimonials : []}
        loading={isLoading}
        rowKey="_id"
        scroll={{ x: 600 }}
      />

      {/* ==================Update Testimonial============== */}
      <Modal
        title="Update Product"
        open={updateModalVisible}
        onCancel={handleUpdateModalClose}
        footer={null}
      >
        <Form
          onFinish={handleUpdate}
          initialValues={currentTestimonial}
          form={form}
        >
          <Form.Item
            label="User Name"
            name="username"
            rules={[{ required: true, message: "Please enter user name" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Designation"
            name="designation"
            rules={[{ required: true, message: "Please enter designation" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Comment"
            name="comment"
            rules={[{ required: true, message: "Please enter comment" }]}
          >
            <TextArea
              placeholder="Write a Comment Regarding this Product"
              autoSize
            />
          </Form.Item>
          <Form.Item label="Rating" name="rating">
            <InputNumber
              min={1}
              max={10}
              defaultValue={3}
              // onChange={onChange}
            />
          </Form.Item>
          <Form.Item name="status" valuePropName="checked">
            {/* <Checkbox>Active</Checkbox> */}
            <Switch checkedChildren="Active" unCheckedChildren="DeActive" />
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
      {/* ==================Create Testimonial============== */}
      <Modal
        title="Create Testimonial"
        open={createModalVisible}
        onCancel={handleCreateModalClose}
        footer={null}
        maskClosable={false}
        width="40rem"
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
                label="User Name"
                name="username"
                rules={[{ required: true, message: "Please enter user name" }]}
              >
                <Input />
              </Form.Item>
              <Form.Item
                label="Designation"
                name="designation"
                rules={[{ required: true, message: "Please enter user name" }]}
              >
                <Input />
              </Form.Item>
              <Form.Item
                label="Comment"
                name="comment"
                rules={[{ required: true, message: "Please enter user name" }]}
              >
                <TextArea
                  placeholder="Write a Comment Regarding this Product"
                  autoSize
                />
              </Form.Item>
              <Form.Item label="Rating" name="rating" required>
                <InputNumber
                  min={1}
                  max={10}
                  defaultValue={2}
                  // onChange={onChange}
                />
              </Form.Item>
              <Form.Item
                label="Status"
                name="status"
                valuePropName="checked"
                defaultValue="checked"
                required
              >
                <Switch checkedChildren="Active" unCheckedChildren="DeActive" />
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

export default Testimonial;
