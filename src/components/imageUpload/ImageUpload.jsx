import React, { useState } from 'react';
import { Upload } from 'antd';
import { LoadingOutlined, PlusOutlined } from '@ant-design/icons';


const ImageUpload = () => {
  const [loading, setLoading] = useState(false);
  const [imageFiles, setImageFiles] = useState([]);

  const handleChange = (info) => {
    if (info.file.status === 'uploading') {
      setLoading(true);
      return;
    }
    if (info.file.status === 'done') {
      // Update state with the uploaded file objects
      setLoading(false);
      setImageFiles([...imageFiles, info.file.originFileObj]);
    }
  };

  const customRequest = ({ file, onSuccess }) => {
    setTimeout(() => {
      // Simulate an upload process, replace with actual logic
      onSuccess("ok");
    }, 1000);
  };

  const uploadButton = (
    <div>
      {loading ? <LoadingOutlined /> : <PlusOutlined />}
      <div style={{ marginTop: 8 }}>Upload</div>
    </div>
  );

  return (
    <Upload
      name="avatar"
      listType="picture-card"
      className="image-upload"
      showUploadList={false}
      customRequest={customRequest}
      onChange={handleChange}
      multiple
    >
      {imageFiles.map((file, index) => (
        <img
          key={index}
          src={URL.createObjectURL(file)}
          alt={`Image ${index + 1}`}
          style={{ width: '100%' }}
        />
      ))}
      {uploadButton}
    </Upload>
  );
};

export default ImageUpload;
