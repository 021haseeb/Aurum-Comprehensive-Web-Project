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
  InputNumber,
  Image,
  Tabs,
  Upload,
} from "antd";
import {
  fetchProducts,
  deleteProduct,
  updateProduct,
  createProduct,
} from "../../features/product/productSlice";
import { fetchCategories } from "../../features/category/categorySlice";
import { fetchColors } from "../../features/color/colorSlice";
import { fetchSizes } from "../../features/size/sizeSlice";
import Select from "../../components/select/Select";
import { HOST } from "../../appConsts";
import axios from "axios";
import { toast } from "react-toastify";

const API_URL = `${HOST}/api/uploadImage/`;
const { TabPane } = Tabs;
const ProductTable = () => {
  const [form] = Form.useForm();
  const [createForm] = Form.useForm();
  const dispatch = useDispatch();
  const { products, isLoading } = useSelector((state) => state.products);
  const categories = useSelector((state) => state.categories.categories);
  const colors = useSelector((state) => state.colors.colors);
  const sizes = useSelector((state) => state.sizes.sizes);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [editButtonLoader, setEditButtonLoader] = useState(false);
  const [imageUrl, setImageUrl] = useState({});
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState("");
  const [variationArray, setVariationArray] = useState([]);
  const [inventory, setInventory] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const [fileList, setFileList] = useState([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [filterCategories, setFilterCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);
  useEffect(() => {
    if (categories.length <= 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, categories.length]);
  useEffect(() => {
    const totalQuantity = variationArray.reduce((accumulator, item) => {
      return accumulator + item.quantity;
    }, 0);

    setInventory(totalQuantity);
  }, [variationArray]);

  useEffect(() => {
    form.setFieldsValue(currentProduct);
  }, [currentProduct, form]);

  const handleUploadChange = async (e) => {
    setFileList(e.fileList);
    if (e.file) {
      const fileData = e.fileList[0].originFileObj;
      const formData = new FormData();
      formData.append("image", fileData);
      const response = await axios.post(API_URL, formData);
      setImageUrl({ url: `${response.data.imgeUrl}` });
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

  const handleUpdateModalOpen = async (product) => {
    // const fileObjects = product.images.map((image, index) => ({
    //   uid: index,
    //   name: `image-${index + 1}.jpg`, // A unique name for each image
    //   status: "done",
    //   url: `${HOST}/${image.url}`,
    // }));
    try {
      setEditButtonLoader((prevLoaders) => ({
        ...prevLoaders,
        [product._id]: true,
      }));

      const fileObjects = product.images
        ? [
            {
              name: `${product.name}.jpg`,
              url: `${HOST}/${product.images[0].url}`,
            },
          ]
        : [];
      setFileList(fileObjects);

      await Promise.all([
        getCategories(),
        dispatch(fetchColors()),
        dispatch(fetchSizes()),
      ]);

      setCurrentProduct(product);
      setVariationArray(product.variants);
      setCategory(product.categoryName);
      setSubCategory(product.subCategoryName);

      // Finally, setUpdateModalVisible to true
      setEditButtonLoader((prevLoaders) => ({
        ...prevLoaders,
        [product._id]: false,
      }));
      setUpdateModalVisible(true);
    } catch (error) {
      setEditButtonLoader((prevLoaders) => ({
        ...prevLoaders,
        [product._id]: false,
      }));

      console.error("Error:", error);
    }
  };

  const handleUpdateModalClose = () => {
    setFileList([]);
    setCurrentProduct(null);
    setVariationArray([]);
    setSubCategories([]);
    setUpdateModalVisible(false);
  };
  const handleCreateModalOpen = () => {
    handleCreateModalClose();

    dispatch(fetchColors());
    dispatch(fetchSizes());

    getCategories();
    setCreateModalVisible(true);
  };

  const getCategories = () => {
    const mainCategory = categories.filter(
      (category) => !category.parentCategory
    );
    setFilterCategories(mainCategory);
  };
  const handleCreateModalClose = () => {
    createForm.resetFields();
    setFileList([]);
    setVariationArray([]);
    setSubCategories([]);
    setCreateModalVisible(false);
  };

  const handleUpdate = async (updatedData) => {
    debugger;
    let arr = [];
    variationArray.map((item) =>
      arr.push({
        color: item.color,
        size: item.size,
        quantity: item.quantity,
      })
    );
    let check = {
      ...updatedData,
      images: [imageUrl],
      variants: arr,
      inventory: inventory,
    };

    dispatch(
      updateProduct({
        id: currentProduct._id,
        productData: check,
      })
    ).then((data) => {
      dispatch(fetchProducts());

      toast.success(data.payload.message);
    });

    handleUpdateModalClose();
  };
  const handleDelete = (productId) => {
    Modal.confirm({
      title: "Confirm Delete",
      content: "Are you sure you want to delete this product?",
      onOk: () => {
        dispatch(deleteProduct(productId)).then((data) => {
          toast.success(data.payload.message);
        });
      },
    });
  };
  const handleDeleteVariation = (variationId) => {
    const updatedVariationArray = variationArray.filter(
      (variation) => variation._id !== variationId
    );
    setVariationArray(updatedVariationArray);
  };

  const handleCreate = (newData) => {
    const isFormValid = createForm.validateFields();
    debugger;

    if (isFormValid) {
      let arr = [];
      variationArray.map((item) =>
        arr.push({
          color: item.color,
          size: item.size,
          quantity: item.quantity,
        })
      );
      let check = {
        ...newData,
        images: [imageUrl],
        variants: arr,
        inventory: inventory,
      };

      dispatch(createProduct(check)).then((data) => {
        dispatch(fetchProducts());

        toast.success(data.payload.message);
      });

      handleCreateModalClose();
    }
  };
  const handleChangeCategory = (value, option, eventFor) => {
    setCategory(option?.children);
    if (value === undefined) {
      if (eventFor === "update") {
        form.setFieldsValue({ subCategory: undefined, category: undefined });
        setSubCategories([]);
        setSubCategory(undefined);
        setResetKey(resetKey + 1);
      } else {
        createForm.setFieldsValue({
          subCategory: undefined,
        });
        setSubCategories([]);
        setResetKey(resetKey + 1);
      }

      return; // Exit the function
    }
    const filteredSubcategories = categories.filter(
      (category) => category.parentCategory === value
    );

    setSubCategories(filteredSubcategories);
  };

  const handleChangeVariation = () => {
    const newVariation = {
      color,
      size,
      quantity,
      _id: Math.random(),
    };

    setVariationArray([...variationArray, newVariation]);
    setColor("");
    setSize("");
    setQuantity("");
    setResetKey(resetKey + 1);
  };
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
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
        return <Image width={100} src={`${HOST}/${text && text[0].url}`} />;
      },
    },
    {
      title: "Actions",
      dataIndex: "_id",
      key: "actions",
      render: (productId, record) => (
        <Space size="small">
          <Button
            className="w-20"
            loading={editButtonLoader[record._id]}
            onClick={() => handleUpdateModalOpen(record)}
          >
            Edit
          </Button>
          <Button onClick={() => handleDelete(productId)}>Delete</Button>
        </Space>
      ),
    },
  ];
  const columnsForVariation = [
    {
      title: "Color",
      dataIndex: "color",
      key: "name",
    },
    {
      title: "Size",
      dataIndex: "size",
      key: "size",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
    },

    {
      title: "Actions",
      dataIndex: "_id",
      key: "actions",
      render: (variationId) => (
        <Space size="small">
          <Button onClick={() => handleDeleteVariation(variationId)}>
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  const handleChangeSubCategory = (_value, option) => {
    setSubCategory(option?.children);
  };

  return (
    <div className="container mx-auto mt-8">
      <h1 className="text-2xl font-bold mb-4">Product List</h1>
      <Button className="flex justify-end" onClick={handleCreateModalOpen}>
        Create Product
      </Button>

      <Table
        columns={columns}
        dataSource={products}
        loading={isLoading}
        rowKey="_id"
        scroll={{ x: 600 }}
      />
      {/* ==================Update Product============== */}
      <Modal
        title="Update Product"
        open={updateModalVisible}
        onCancel={handleUpdateModalClose}
        footer={null}
        width="50%"
      >
        <Form
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          onFinish={handleUpdate}
          initialValues={currentProduct}
          form={form}
        >
          <Tabs>
            <TabPane tab="Basic Info" key="tab1">
              <Form.Item
                label="Name"
                name="name"
                rules={[{ required: true, message: "Please enter name" }]}
              >
                <Input />
              </Form.Item>
              <Form.Item
                label="Description"
                name="description"
                rules={[
                  { required: true, message: "Please enter description" },
                ]}
              >
                <Input />
              </Form.Item>

              <Form.Item
                label="Brand"
                name="brand"
                rules={[{ required: true, message: "Please Select brand" }]}
              >
                <Input />
              </Form.Item>

              <Form.Item
                label="Category"
                name="category"
                rules={[{ required: true, message: "Please Select category" }]}
              >
                <Select
                  array={filterCategories}
                  placeholder="Select Category"
                  onChange={(value, option) =>
                    handleChangeCategory(value, option, "update")
                  }
                  valueForSelect={category}
                />
              </Form.Item>

              <Form.Item
                label="S-category"
                name="subCategory"
                rules={[
                  { required: true, message: "Please Select subCategory" },
                ]}
              >
                <Select
                  key={`color-select-${resetKey}`}
                  array={subCategories}
                  placeholder="Select Sub-category"
                  onChange={handleChangeSubCategory}
                  valueForSelect={subCategory}
                />
              </Form.Item>

              <Form.Item
                label="Price"
                name="price"
                rules={[{ required: true, message: "Please enter price" }]}
              >
                <InputNumber className="w-[100%]" min={0} />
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
            </TabPane>

            <TabPane tab="Variation" key="tab2">
              <div className="flex items-center mb-2">
                <Select
                  key={`color-select-${resetKey}`}
                  array={colors}
                  placeholder="Select Color"
                  onChange={(e) => setColor(e ? e : "")}
                  optionName="colorName"
                  optionValue="colorName"
                  width="30%"
                  value={color}
                />
                <Select
                  key={`size-select-${resetKey}`}
                  array={sizes}
                  placeholder="Select Size"
                  onChange={(e) => setSize(e ? e : "")}
                  optionValue="name"
                  width="30%"
                  value={size}
                />
                <InputNumber
                  placeholder="Quantity"
                  className="w-[30%] h-8 "
                  min={1}
                  onChange={(e) => setQuantity(e ? e : "")}
                  value={quantity}
                />
                <button
                  type="button"
                  className="bg-blue-500 text-white rounded-md ml-2 w-[8%] h-7"
                  onClick={handleChangeVariation}
                >
                  Add
                </button>
              </div>
              <Table
                columns={columnsForVariation}
                dataSource={variationArray}
                rowKey="_id"
                size="small"
                pagination={false}
              />
              <Form.Item label="Inventory" className="mt-3">
                <InputNumber value={inventory} readOnly />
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
                  Update
                </Button>
              </div>
            </TabPane>
          </Tabs>
        </Form>
      </Modal>
      {/* ==================Create Product============== */}
      <Modal
        title="Create Product"
        open={createModalVisible}
        onCancel={handleCreateModalClose}
        footer={null}
        maskClosable={false}
        width="45%"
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
                label="Name"
                name="name"
                rules={[{ required: true, message: "Please enter name" }]}
              >
                <Input />
              </Form.Item>
              <Form.Item
                label="Description"
                name="description"
                rules={[
                  { required: true, message: "Please enter description" },
                ]}
              >
                <Input />
              </Form.Item>

              <Form.Item
                label="Brand"
                name="brand"
                rules={[{ required: true, message: "Please enter brand" }]}
              >
                <Input />
              </Form.Item>

              <Form.Item
                label="Category"
                name="category"
                rules={[{ required: true, message: "Please Select category" }]}
              >
                <Select
                  array={filterCategories}
                  placeholder="Select Category"
                  onChange={handleChangeCategory}
                />
              </Form.Item>

              <Form.Item
                label="S-category"
                name="subCategory"
                rules={[
                  { required: true, message: "Please Select subCategory" },
                ]}
              >
                <Select
                  key={`color-select-${resetKey}`}
                  array={subCategories}
                  placeholder="Select Sub-category"
                  onChange={handleChangeSubCategory}
                />
              </Form.Item>
              <Form.Item
                label="Price"
                name="price"
                rules={[{ required: true, message: "Please enter price" }]}
              >
                <InputNumber className="w-[100%]" min={0} />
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
            </TabPane>

            <TabPane tab="Variation" key="tab2">
              <div className="flex items-center item mb-2">
                <div className="flex-1">
                  <Form.Item
                    name="color"
                    rules={[{ required: true, message: "Please Select color" }]}
                  >
                    <Select
                      key={`color-select-${resetKey}`}
                      array={colors}
                      placeholder="Select Color"
                      onChange={(e) => setColor(e ? e : "")}
                      optionName="colorName"
                      optionValue="colorName"
                      value={color}
                    />
                  </Form.Item>
                </div>
                <div className="flex-1">
                  <Form.Item
                    name="size"
                    rules={[{ required: true, message: "Please Select size" }]}
                    // className="w-[30%]"
                  >
                    <Select
                      key={`size-select-${resetKey}`}
                      array={sizes}
                      placeholder="Select Size"
                      onChange={(e) => setSize(e ? e : "")}
                      optionValue="name"
                      width="100%"
                      value={size}
                    />
                  </Form.Item>
                </div>
                <div className="flex-1">
                  <Form.Item
                    name="quantity"
                    rules={[
                      { required: true, message: "Please Select Quantity" },
                    ]}
                    // className="w-[30%]"
                  >
                    <InputNumber
                      placeholder="Quantity"
                      // className="w-[30%] h-8 "
                      min={1}
                      onChange={(e) => setQuantity(e ? e : "")}
                      value={quantity}
                      style={{ width: "100%" }}
                    />
                  </Form.Item>
                </div>
                <button
                  type="button"
                  className="bg-blue-500 text-white rounded-md ml-2 w-[10%] mb-5 h-8"
                  onClick={handleChangeVariation}
                >
                  Add
                </button>
              </div>
              {variationArray.length > 0 && (
                <Table
                  columns={columnsForVariation}
                  dataSource={variationArray}
                  rowKey="_id"
                  size="small"
                  pagination={false}
                />
              )}
              <Form.Item label="Inventory" className="">
                <InputNumber value={inventory} readOnly />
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
    </div>
  );
};

export default ProductTable;
