import React, { useRef, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { Badge, Button, Input, Space, Table } from 'antd';
import Highlighter from 'react-highlight-words';
import { Tag } from 'antd';
import moment from 'moment';
import './AurumBalance.css'

const data = [
    {
        key: '1',
        personName: 'PANINI DONRUSS MELVIN GORDON III IGC GEM 10',
        status: "Incomplete",
        amount: 1500,
        type: 'Deposit',
        wallet: '200 you have to Withdraw for Bank Transfer',
        tags: ['Deposit'],
    },
    {
        key: '2',
        personName: 'PANINI DONRUSS MELVIN GORDON III IGC GEM 10',
        status: "Complete",
        amount: 1000,
        type: 'Withdraw',
        wallet: '200 you have to Withdraw for Bank Transfer',
        tags: ['Withdraw'],
    },
    {
        key: '3',
        personName: 'PANINI DONRUSS MELVIN GORDON III IGC GEM 10',
        status: "Complete",
        amount: 500,
        type: 'Transfer',
        wallet: '200 you have to Withdraw for Bank Transfer',
        tags: ['Transfer'],
    },
    {
        key: '4',
        personName: 'PANINI DONRUSS MELVIN GORDON III IGC GEM 10',
        status: "Incomplete",
        amount: 150,
        type: 'Deposit',
        wallet: '200 you have to Withdraw for Bank Transfer',
        tags: ['Deposit'],
    },
    {
        key: '5',
        personName: 'PANINI DONRUSS MELVIN GORDON III IGC GEM 10',
        status: "Incomplete",
        amount: 1500,
        type: 'Deposit',
        wallet: '200 you have to Withdraw for Bank Transfer',
        tags: ['Deposit'],
    },
    {
        key: '6',
        personName: 'PANINI DONRUSS MELVIN GORDON III IGC GEM 10',
        status: "Complete",
        amount: 1000,
        type: 'Withdraw',
        wallet: '200 you have to Withdraw for Bank Transfer',
        tags: ['Withdraw'],
    },
    {
        key: '7',
        personName: 'PANINI DONRUSS MELVIN GORDON III IGC GEM 10',
        status: "Complete",
        amount: 500,
        type: 'Transfer',
        wallet: '200 you have to Withdraw for Bank Transfer',
        tags: ['Transfer'],
    },
    {
        key: '8',
        personName: 'PANINI DONRUSS MELVIN GORDON III IGC GEM 10',
        status: "Incomplete",
        amount: 150,
        type: 'Deposit',
        wallet: '200 you have to Withdraw for Bank Transfer',
        tags: ['Deposit'],
    },
    {
        key: '9',
        personName: 'PANINI DONRUSS MELVIN GORDON III IGC GEM 10',
        status: "Complete",
        amount: 500,
        type: 'Transfer',
        wallet: '200 you have to Withdraw for Bank Transfer',
        tags: ['Transfer'],
    },
    {
        key: '10',
        personName: 'PANINI DONRUSS MELVIN GORDON III IGC GEM 10',
        status: "Incomplete",
        amount: 150,
        type: 'Deposit',
        wallet: '200 you have to Withdraw for Bank Transfer',
        tags: ['Deposit'],
    },

];

const AurumBalanceTable = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(5);
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');
    const searchInput = useRef(null);



    const handleSearch = (selectedKeys, confirm, dataIndex) => {
        confirm();
        setSearchText(selectedKeys[0]);
        setSearchedColumn(dataIndex);
    };
    // const handleReset = (clearFilters) => {
    //     clearFilters();
    //     setSearchText('');
    // };
    const handleChangePage = (page) => {
        setCurrentPage(page);
    };

    const handleChangePageSize = (current, size) => {
        setCurrentPage(1);
        setPageSize(size);
    };


    const getColumnSearchProps = (dataIndex) => ({
        filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (
            <div
                style={{
                    padding: 8,
                }}
                onKeyDown={(e) => e.stopPropagation()}
            >
                <Input
                    ref={searchInput}
                    placeholder={`Search ${dataIndex}`}
                    value={selectedKeys[0]}
                    onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
                    style={{
                        marginBottom: 5,
                        fontSize: 16,
                        display: 'block',
                        borderRadius: 5,
                    }}
                />
                <Space>
                    <Button
                        type="primary"
                        onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
                        icon={<SearchOutlined />}
                        size="small"
                        style={{
                            width: 90, color: 'black', backgroundColor: '#FEBA12'
                        }}
                    >
                        Search
                    </Button>

                </Space>
            </div>
        ),
        filterIcon: (filtered) => (
            <SearchOutlined
                style={{
                    color: filtered ? '#1677ff' : undefined,
                }}
            />
        ),
        onFilter: (value, record) =>
            record[dataIndex].toString().toLowerCase().includes(value.toLowerCase()),
        onFilterDropdownOpenChange: (visible) => {
            if (visible) {
                setTimeout(() => searchInput.current?.select(), 100);
            }
        },
        render: (text) =>
            searchedColumn === dataIndex ? (
                <Highlighter
                    highlightStyle={{
                        backgroundColor: '#ffc069',
                        padding: 0,
                    }}
                    searchWords={[searchText]}
                    autoEscape
                    textToHighlight={text ? text.toString() : ''}
                />
            ) : (

                <span style={{ fontSize: 'smaller' }}>{text}</span>
            ),
    });

    const paginationConfig = {
        current: currentPage,
        pageSize: pageSize,
        total: data.length, // Total number of items in the data array
        onChange: handleChangePage,
        onShowSizeChange: handleChangePageSize,
        // showSizeChanger: true,
        // showQuickJumper: true,
    };


    const columns = [
        {
            title: 'Person Name',
            dataIndex: 'personName',
            key: 'personName',
            width: '20%',
            ...getColumnSearchProps('personName'),


        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            width: '15%',
            render: (text) => {
                let badgeColor;
                let badgeText;

                if (text === 'Incomplete') {
                    badgeColor = 'error'; // Red color for Incomplete
                    badgeText = 'Incomplete';
                } else {
                    badgeColor = 'success'; // Green color for Completed
                    badgeText = 'Completed';
                }

                const badgeStyle = {
                    color: 'white', // Set text color to white
                };

                return <Badge status={badgeColor} text={badgeText} style={badgeStyle} />;
            },
        },
        {
            title: 'Type',
            key: 'tags',
            dataIndex: 'tags',
            width: '5%',
            render: (_, { tags }) => (
                <>
                    {tags.map((tag) => {
                        let color;
                        if (tag === 'Withdraw') {
                            color = '#FF0000'; // Red for Deposit
                        } else if (tag === 'Transfer') {
                            color = '#0099ff'; // Blue for Transfer
                        } else if (tag === 'Deposit') {
                            color = '#51dd15'; // Green for Withdraw
                        } else {
                            color = 'default'; // Default color for other tags
                        }

                        return (
                            <Tag color={color} key={tag}>
                                {tag.toUpperCase()}
                            </Tag>
                        );
                    })}
                </>
            ),
        },
        {
            title: 'Wallet',
            dataIndex: 'wallet',
            key: 'wallet',
            width: '25%',
        },
        {
            title: 'Amount',
            dataIndex: 'amount',
            key: 'amount',
            width: '10%',
            render: (amount, record) => {
                let color, sign;

                if (record.type === 'Withdraw') {
                    color = '#fa2525';
                    sign = '-';
                } else if (record.type === 'Deposit') {
                    color = '#51dd15';
                    sign = '+';
                } else if (record.type === 'Transfer') {
                    sign = '⇋';
                    color = '#0099ff';
                } else {
                    // Default case
                    color = 'black';
                    sign = '';
                }

                return (
                    <span style={{ color, fontSize: 15 }}>
                        {sign} {amount}
                    </span>
                );
            },
        },
        {
            title: 'Time',
            dataIndex: 'time',
            key: 'time',

            render: (time) => moment(time).format('YYYY-MM-DD HH:mm:ss'),
        },

    ];



    return <Table
        columns={columns}
        dataSource={data}
        pagination={paginationConfig}
        scroll={{ x: true, y: 300 }}
        className="custom-scrollbar-width"
    />

};
export default AurumBalanceTable;