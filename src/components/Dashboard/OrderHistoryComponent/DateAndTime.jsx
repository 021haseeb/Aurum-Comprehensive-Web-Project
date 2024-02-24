import React from 'react';
import { DatePicker, Space } from 'antd';
const onChange = (date, dateString) => {
    console.log(date, dateString);
};

const DateAndTime = () => (

    <Space direction="vertical" size={12}>
        <DatePicker onChange={onChange} showTime needConfirm={false} />
    </Space>

);
export default DateAndTime;