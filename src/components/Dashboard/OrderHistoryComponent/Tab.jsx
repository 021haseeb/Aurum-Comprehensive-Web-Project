/* eslint-disable no-unused-vars */
import React from 'react';
import { Tabs, Badge } from 'antd';
import OrderTable from './OrderTable';

const onChange = (key) => {
    console.log(key);
};

const items = [
    {
        key: '1',
        label: (
            <span style={{ color: 'white' }}>
                All
            </span>
        ),
        children: <OrderTable title="All" />,
    },
    // {
    //     key: '2',
    //     label: (
    //         <span style={{ color: 'white' }}>
    //             Pending <Badge count={10} style={{ backgroundColor: '#374151', color: '#fff', marginLeft: 10 }} />
    //         </span>
    //     ),
    //     children: 'Pending Under Process',
    // },
    // {
    //     key: '3',
    //     label: (
    //         <span style={{ color: 'white' }}>
    //             In transit <Badge count={5} style={{ backgroundColor: '#374151', color: '#fff', marginLeft: 10 }} />
    //         </span>
    //     ),
    //     children: 'In transit Comming Soon',
    // },
    // {
    //     key: '4',
    //     label: (
    //         <span style={{ color: 'white' }}>
    //             Delivered <Badge count={10} style={{ backgroundColor: '#374151', color: '#fff', marginLeft: 10 }} />
    //         </span>
    //     ),
    //     children: 'Delivered Under Process',
    // },
    // {
    //     key: '5',
    //     label: (
    //         <span style={{ color: 'white' }}>
    //             Canceled <Badge count={20} style={{ backgroundColor: '#374151', color: '#fff', marginLeft: 10 }} />
    //         </span>
    //     ),
    //     children: 'Canceled Under Process',
    // },
];

const Tab = () => (
    <Tabs
        defaultActiveKey="1"
        tabBarStyle={{ color: '#fff' }}
        onChange={onChange}

    >
        {items.map((item) => (
            <Tabs.TabPane
                key={item.key}
                tab={item.label} >
                {item.children}

            </Tabs.TabPane>
        ))}
    </Tabs>

);

export default Tab;
