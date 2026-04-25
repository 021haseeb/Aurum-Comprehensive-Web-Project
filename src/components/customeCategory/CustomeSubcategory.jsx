/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Button, Space, Modal, Form, Input, Tabs, Select } from "antd";
import { deleteBanner } from "../../features/banner/bannerSlice";
import {
  fetchAllBanners,
  createBanner,
  updateBanner,
} from "../../features/banner/bannerSlice";
import TabPane from "antd/es/tabs/TabPane";

function CustomeSubcategory() {
  const [form] = Form.useForm();
  const [createForm] = Form.useForm();
  const dispatch = useDispatch();
  const { banners } = useSelector((state) => state.banners);
  const categories = useSelector((state) => state.categories.categories);
  const isLoading = useSelector((state) => state.banners.isLoading);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [currentBanner, setCurrentBanner] = useState(null);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [variationArray, setVariationArray] = useState([]);
  const [filterCategories, setFilterCategories] = useState([]);
  const [inventory, setInventory] = useState(0);
  const [subCategories, setSubCategories] = useState([]);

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

  const handleUpdateModalOpen = async (banner) => {
    setCurrentBanner(banner);
    setImageUrl(""); // Reset the imageUrl
    // setFileList([]); // Reset the fileList
    setUpdateModalVisible(true);
  };

  const handleUpdateModalClose = () => {
    setCurrentBanner(null);
    setUpdateModalVisible(false);
  };

  const handleCreateModalOpenforsubcategory = () => {
    const mainCategory = categories.filter(
      (category) => !category.parentCategory
    );
    setFilterCategories(mainCategory);
    setCreateModalVisible(true);
  };

  const handleCreateModalClose = () => {
    createForm.resetFields();
    setCreateModalVisible(false);
    setVariationArray([]);
    // setFileList([]);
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

  const handleChangecategory = (value) => {
    
    const filteredSubcategories = categories.filter(
      (category) => category.parentCategory === value
    );
    setSubCategories(filteredSubcategories);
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
      title: "Name",
      dataIndex: "name",
      key: "name",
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
      <h1 className="text-2xl font-bold mb-4">
        Custome Categoery & Sub-Category
      </h1>
      {/*  ================= ================= ================= ================= Sub-Categoery ================= ================= ================= ================= =================*/}
      <div className="">
        <Button
          className="flex justify-end"
          onClick={handleCreateModalOpenforsubcategory}
        >
          Create Sub-Categoery
        </Button>
        <Table
          columns={columns}
          dataSource={banners}
          loading={isLoading}
          rowKey="_id"
          scroll={{ x: 600 }}
        />
        {/*  ======================================================================== Create Sub-Category ================================================== */}

        <Modal
          title="Create Sub-Category"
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
                <Form.Item label="Name" name="name">
                  <Input />
                </Form.Item>
                <Form.Item
                  label="Category"
                  name="category"
                  rules={[{ required: true, message: "Please enter category" }]}
                >
                  <Select
                    array={filterCategories}
                    placeholder="Select Category"
                    onChange={handleChangecategory}
                    // optionValue="name"
                  />
                </Form.Item>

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

        {/* ================== ==================================== Update Sub-Category ====================================================== ============== */}
        <Modal
          title="Update Sub-Category"
          open={updateModalVisible}
          onCancel={handleUpdateModalClose}
          footer={null}
        >
          <Form
            onFinish={handleUpdate}
            initialValues={currentBanner}
            form={form}
          >
            <Form.Item label="Name" name="name">
              <Input />
            </Form.Item>

            <Form.Item
              label="Category"
              name="category"
              rules={[{ required: true, message: "Please enter category" }]}
            >
              <Select
                array={filterCategories}
                placeholder="Select Category"
                onChange={handleChangecategory}
                // optionValue="name"
              />
            </Form.Item>

            <Form.Item valuePropName="fileList">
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
      </div>
    </div>
  );
}

export default CustomeSubcategory;
