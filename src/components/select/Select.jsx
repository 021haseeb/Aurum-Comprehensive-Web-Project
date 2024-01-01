import React from "react";
import { Select } from "antd";
const { Option } = Select;

function SelectComponent({
  placeholder,
  onChange,
  array,
  optionName,
  width,
  optionValue,
  valueForSelect,
}) {
  return (
    <Select
      style={{ width: width ? width : "100%" }}
      placeholder={placeholder}
      showSearch
      value={valueForSelect}
      optionFilterProp="children"
      filterOption={(input, option) =>
        option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
      }
      onChange={onChange}
      allowClear={true}
    >
      {array?.map((item) => (
        <Option key={item._id} value={item[optionValue ? optionValue : "_id"]}>
          {item[optionName ? optionName : "name"]}
        </Option>
      ))}
    </Select>
  );
}

export default SelectComponent;
