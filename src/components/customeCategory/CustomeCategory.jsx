/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Button, Space, Modal, Form, Input, Tabs, Select } from "antd";
import { toast } from "react-toastify";
import { deleteCategory } from "../../features/category/categorySlice";
import {
  fetchAllCategories,
  fetchAllSubCategories,
  createCategory,
  updateCategory,
} from "../../features/category/categorySlice"; 
import TabPane from "antd/es/tabs/TabPane";
const { Option } = Select;

function CustomeCategory() {
  const [form] = Form.useForm();
  const [createForm] = Form.useForm();
  const dispatch = useDispatch();
  const {  categories, isLoading, message ,subCategories} = useSelector(
    (state) => state.categories
  );
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentCategory, setCurrentCategory] = useState(null);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [keyValue, setkeyValue] = useState("");
  const [dropdownCategory, setDropdownCategory] = useState([]);

  useEffect(() => {
    ;
    dispatch(fetchAllCategories());
  }, [dispatch]);


  useEffect(() => {
    if (keyValue === "") {
      setDropdownCategory(categories);
    }
  }, [isLoading]);

  useEffect(() => {
    form.setFieldsValue(currentCategory);
  }, [currentCategory, form]);

  const handleCreateOrUpdateModalOpen = async (category) => {
    if (category) {
      createForm.setFieldsValue(category); // Populate the form with category data
      setCurrentCategory(category);
    } else {
      setCurrentCategory(null);
      createForm.setFieldsValue({ name: "" });
    }
    setCreateModalVisible(true);
  };

  const handleCreateModalClose = () => {
    createForm.resetFields();
    setCreateModalVisible(false);
  };

  const handleDelete = (categoryId) => {
    Modal.confirm({
      title: "Confirm Delete",
      content: "Are you sure you want to delete this item?",
      onOk: () => {
        ;
        dispatch(deleteCategory(categoryId)).then((data) =>
          showToast(data)
        ).catch((error) => console.log(error))
      },
    });
  };

  const handleCreateOrUpdate = async (newData) => {
    if (currentCategory) {
      let check = {
        ...newData,
        id: currentCategory._id,
      };
      var data = await dispatch(updateCategory(check));
      showToast(data);
    } else {
      let check = {
        ...newData,
      };
      dispatch(createCategory(check)).then((data) => showToast(data));
    }

    handleCreateModalClose();
  };
  const showToast = (data) => {
    ;
    const { error, payload } = data;
    if (error) {
      toast.error(`${data.payload}`);
    } else {
      if (keyValue === "Sub-") {
        dispatch(fetchAllSubCategories());
      } else {
        dispatch(fetchAllCategories());
      }
      toast.success(`${payload.message}`);
    }
  };

  const handletabchange = (TabKey) => {
    if (TabKey === "1") {
      setkeyValue("");
      dispatch(fetchAllCategories());
    } else {
      setkeyValue("Sub-");
      dispatch(fetchAllSubCategories());
    }
  };
  const handleDropdownChange = (id) => {
    setSelectedCategory(id);
  };
  console.log(message);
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
      render: (categoryId, record) => (
        <Space size="small">
          <Button onClick={() => handleCreateOrUpdateModalOpen(record)}>
            Edit
          </Button>
          <Button onClick={() => handleDelete(categoryId)}>Delete</Button>
        </Space>
      ),
    },
  ];
  const SubCatcolumns = [
    {
      title: "Sub Category Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Category Name",
      dataIndex: "categoryName",
      key: "categoryName",
    },

    {
      title: "Actions",
      dataIndex: "_id",
      key: "actions",
      render: (categoryId, record) => (
        <Space size="small">
          <Button onClick={() => handleCreateOrUpdateModalOpen(record)}>
            Edit
          </Button>
          <Button onClick={() => handleDelete(categoryId)}>Delete</Button>
        </Space>
      ),
    },
  ];
  return (
    <div className="container mx-auto mt-8 ">
      <h1 className="text-2xl font-bold mb-4">
        Custome Categoery & Sub-Category
      </h1>
      {/*  ================= ================= ================= ================= Categoery ================= ================= ================= ================= =================*/}
      <Tabs defaultActiveKey="1" onChange={handletabchange}>
        <TabPane tab="Categoery" key="1">
          <div className="">
            <div className=" flex justify-end pb-3">
              <Button
                className="border border-blue-200"
                onClick={() => handleCreateOrUpdateModalOpen(null)}
              >
                Create Categoery
              </Button>
            </div>
            <Table
              columns={columns}
              dataSource={categories}
              loading={isLoading}
              rowKey="_id"
              scroll={{ x: 600 }}
            />
            {/* ================== ====================================================== Create & Update Categoery ==================================================================== */}
          </div>
        </TabPane>
        {/*  ================= ================= ================= ================= Sub-Categoery ================= ================= ================= ================= =================*/}

        <TabPane tab="Sub-Categoery" key="2">
          <div className="">
            <div className=" flex justify-end pb-3">
              <Button
                className="border border-blue-200"
                onClick={() => handleCreateOrUpdateModalOpen(null)}
              >
                Create Sub-Categoery
              </Button>
            </div>
            <Table
              columns={SubCatcolumns}
              dataSource={subCategories}
              loading={isLoading}
              rowKey="_id"
              scroll={{ x: 600 }}
            />
          </div>
        </TabPane>
      </Tabs>
      {/* ================== ====================================================== Create & Update Sub Categoery ==================================================================== */}

      <Modal
        title={
          currentCategory === null
            ? `Create ${keyValue}Category`
            : `Update ${keyValue}Category`
        }
        open={createModalVisible}
        onCancel={handleCreateModalClose}
        footer={null}
        maskClosable={false}
      >
        <Form
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          form={createForm}
          initialValues={currentCategory ? currentCategory : {}}
          onFinish={handleCreateOrUpdate}
          encType="multipart/form-data"
        >
          <Tabs>
            <TabPane tab="Basic Info" key="tab1">
              <Form.Item
                label="Name"
                name="name"
                rules={[
                  {
                    required: true,
                    message: `Please Enter ${keyValue}Categoery`,
                  },
                ]}
              >
                <Input />
              </Form.Item>
              {keyValue === "Sub-" && (
                <Form.Item
                  label="Sub-Cat"
                  name="parentCategory"
                  rules={[
                    {
                      required: true,
                      message: `Please Select Parent Categoery`,
                    },
                  ]}
                >
                  <Select onChange={handleDropdownChange}>
                    {dropdownCategory.map((item) => (
                      <Option key={item._id} value={item._id}>
                        {item.name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              )}

              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <Button
                  type="default"
                  onClick={handleCreateModalClose}
                  style={{ marginRight: 8 }}
                >
                  Cancel
                </Button>
                <Button type="default" htmlType="submit">
                  {currentCategory === null ? "Create " : "Update"}
                </Button>
              </div>
            </TabPane>
          </Tabs>
        </Form>
      </Modal>
    </div>
  );
}

export default CustomeCategory;
