import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Checkbox, Space, message } from 'antd';
import 'antd/dist/antd.min.css';
import './App.css';

function App() {
  const [commentsData, setCommentsData] = useState([]);
  const [usersData, setUsersData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [columnVisibility, setColumnVisibility] = useState({
    // Comments columns
    postId: true,
    id: true,
    name: true,
    email: true,
    body: true,
    // Users columns
    userId: true,
    userName: true,
    username: true,
    userEmail: true,
    address: true,
    phone: true,
    website: true,
    company: true
  });
  
  // Temporary state for modal changes
  const [tempColumnVisibility, setTempColumnVisibility] = useState({
    // Comments columns
    postId: true,
    id: true,
    name: true,
    email: true,
    body: true,
    // Users columns
    userId: true,
    userName: true,
    username: true,
    userEmail: true,
    address: true,
    phone: true,
    website: true,
    company: true
  });

  // Fetch data from both APIs
  const fetchData = async () => {
    setLoading(true);
    try {
      const [commentsResponse, usersResponse] = await Promise.all([
        fetch('https://jsonplaceholder.typicode.com/comments'),
        fetch('https://jsonplaceholder.typicode.com/users')
      ]);
      
      const commentsJson = await commentsResponse.json();
      const usersJson = await usersResponse.json();
      
      setCommentsData(commentsJson);
      setUsersData(usersJson);
    } catch (error) {
      message.error('Failed to fetch data');
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Helper function to extract domain from email
  const extractDomain = (email) => {
    if (!email) return '';
    const parts = email.split('@');
    return parts.length > 1 ? parts[1] : '';
  };

  // Column definitions
  const getColumns = () => {
    const baseColumns = [
      // Comments columns
      {
        title: 'Post ID',
        dataIndex: 'postId',
        key: 'postId',
        width: 100,
        sorter: (a, b) => a.postId - b.postId,
      },
      {
        title: 'ID',
        dataIndex: 'id',
        key: 'id',
        width: 80,
        sorter: (a, b) => a.id - b.id,
      },
      {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
        width: 200,
        sorter: (a, b) => a.name.localeCompare(b.name),
        render: (text) => (
          <div style={{ 
            maxWidth: '180px', 
            overflow: 'hidden', 
            textOverflow: 'ellipsis', 
            whiteSpace: 'nowrap' 
          }}>
            {text}
          </div>
        ),
      },
      {
        title: 'Email',
        key: 'email',
        children: [
          {
            title: 'Mail',
            dataIndex: 'email',
            key: 'email',
            width: 180,
            sorter: (a, b) => a.email.localeCompare(b.email),
            render: (text) => (
              <div style={{ 
                maxWidth: '160px', 
                overflow: 'hidden', 
                textOverflow: 'ellipsis', 
                whiteSpace: 'nowrap' 
              }}>
                {text}
              </div>
            ),
          },
          {
            title: 'Domain',
            dataIndex: 'email',
            key: 'domain',
            width: 150,
            sorter: (a, b) => extractDomain(a.email).localeCompare(extractDomain(b.email)),
            render: (text) => {
              const domain = extractDomain(text);
              return (
                <div style={{ 
                  maxWidth: '130px', 
                  overflow: 'hidden', 
                  textOverflow: 'ellipsis', 
                  whiteSpace: 'nowrap',
                  color: '#1890ff',
                  fontWeight: '500'
                }}>
                  {domain}
                </div>
              );
            },
          },
        ],
      },
      {
        title: 'Body',
        dataIndex: 'body',
        key: 'body',
        width: 300,
        sorter: (a, b) => a.body.localeCompare(b.body),
        render: (text) => (
          <div style={{ 
            maxWidth: '280px', 
            overflow: 'hidden', 
            textOverflow: 'ellipsis', 
            whiteSpace: 'nowrap' 
          }}>
            {text}
          </div>
        ),
      },
      // Users columns
      {
        title: 'User ID',
        dataIndex: 'userId',
        key: 'userId',
        width: 100,
        sorter: (a, b) => a.userId - b.userId,
      },
      {
        title: 'User Name',
        dataIndex: 'userName',
        key: 'userName',
        width: 200,
        sorter: (a, b) => a.userName.localeCompare(b.userName),
        render: (text) => (
          <div style={{ 
            maxWidth: '180px', 
            overflow: 'hidden', 
            textOverflow: 'ellipsis', 
            whiteSpace: 'nowrap' 
          }}>
            {text}
          </div>
        ),
      },
      {
        title: 'Username',
        dataIndex: 'username',
        key: 'username',
        width: 150,
        sorter: (a, b) => a.username.localeCompare(b.username),
        render: (text) => (
          <div style={{ 
            maxWidth: '130px', 
            overflow: 'hidden', 
            textOverflow: 'ellipsis', 
            whiteSpace: 'nowrap' 
          }}>
            {text}
          </div>
        ),
      },
      {
        title: 'User Email',
        key: 'userEmail',
        children: [
          {
            title: 'Mail',
            dataIndex: 'userEmail',
            key: 'userEmail',
            width: 180,
            sorter: (a, b) => a.userEmail.localeCompare(b.userEmail),
            render: (text) => (
              <div style={{ 
                maxWidth: '160px', 
                overflow: 'hidden', 
                textOverflow: 'ellipsis', 
                whiteSpace: 'nowrap' 
              }}>
                {text}
              </div>
            ),
          },
          {
            title: 'Domain',
            dataIndex: 'userEmail',
            key: 'userEmailDomain',
            width: 150,
            sorter: (a, b) => extractDomain(a.userEmail).localeCompare(extractDomain(b.userEmail)),
            render: (text) => {
              const domain = extractDomain(text);
              return (
                <div style={{ 
                  maxWidth: '130px', 
                  overflow: 'hidden', 
                  textOverflow: 'ellipsis', 
                  whiteSpace: 'nowrap',
                  color: '#1890ff',
                  fontWeight: '500'
                }}>
                  {domain}
                </div>
              );
            },
          },
        ],
      },
      {
        title: 'Address',
        key: 'address',
        children: [
          {
            title: 'Street',
            dataIndex: ['address', 'street'],
            key: 'street',
            width: 150,
            sorter: (a, b) => a.address?.street.localeCompare(b.address?.street),
            render: (text) => (
              <div style={{ 
                maxWidth: '130px', 
                overflow: 'hidden', 
                textOverflow: 'ellipsis', 
                whiteSpace: 'nowrap' 
              }}>
                {text}
              </div>
            ),
          },
          {
            title: 'Suite',
            dataIndex: ['address', 'suite'],
            key: 'suite',
            width: 120,
            sorter: (a, b) => a.address?.suite.localeCompare(b.address?.suite),
            render: (text) => (
              <div style={{ 
                maxWidth: '100px', 
                overflow: 'hidden', 
                textOverflow: 'ellipsis', 
                whiteSpace: 'nowrap' 
              }}>
                {text}
              </div>
            ),
          },
          {
            title: 'City',
            dataIndex: ['address', 'city'],
            key: 'city',
            width: 150,
            sorter: (a, b) => a.address?.city.localeCompare(b.address?.city),
            render: (text) => (
              <div style={{ 
                maxWidth: '130px', 
                overflow: 'hidden', 
                textOverflow: 'ellipsis', 
                whiteSpace: 'nowrap' 
              }}>
                {text}
              </div>
            ),
          },
          {
            title: 'Zipcode',
            dataIndex: ['address', 'zipcode'],
            key: 'zipcode',
            width: 120,
            sorter: (a, b) => a.address?.zipcode.localeCompare(b.address?.zipcode),
            render: (text) => (
              <div style={{ 
                maxWidth: '100px', 
                overflow: 'hidden', 
                textOverflow: 'ellipsis', 
                whiteSpace: 'nowrap' 
              }}>
                {text}
              </div>
            ),
          },
          {
            title: 'Geo',
            key: 'geo',
            children: [
              {
                title: 'Latitude',
                dataIndex: ['address', 'geo', 'lat'],
                key: 'lat',
                width: 120,
                sorter: (a, b) => parseFloat(a.address?.geo?.lat) - parseFloat(b.address?.geo?.lat),
                render: (text) => (
                  <div style={{ 
                    maxWidth: '100px', 
                    overflow: 'hidden', 
                    textOverflow: 'ellipsis', 
                    whiteSpace: 'nowrap',
                    color: '#52c41a'
                  }}>
                    {text}
                  </div>
                ),
              },
              {
                title: 'Longitude',
                dataIndex: ['address', 'geo', 'lng'],
                key: 'lng',
                width: 120,
                sorter: (a, b) => parseFloat(a.address?.geo?.lng) - parseFloat(b.address?.geo?.lng),
                render: (text) => (
                  <div style={{ 
                    maxWidth: '100px', 
                    overflow: 'hidden', 
                    textOverflow: 'ellipsis', 
                    whiteSpace: 'nowrap',
                    color: '#52c41a'
                  }}>
                    {text}
                  </div>
                ),
              },
            ],
          },
        ],
      },
      {
        title: 'Phone',
        dataIndex: 'phone',
        key: 'phone',
        width: 180,
        sorter: (a, b) => a.phone.localeCompare(b.phone),
        render: (text) => (
          <div style={{ 
            maxWidth: '160px', 
            overflow: 'hidden', 
            textOverflow: 'ellipsis', 
            whiteSpace: 'nowrap' 
          }}>
            {text}
          </div>
        ),
      },
      {
        title: 'Website',
        dataIndex: 'website',
        key: 'website',
        width: 150,
        sorter: (a, b) => a.website.localeCompare(b.website),
        render: (text) => (
          <div style={{ 
            maxWidth: '130px', 
            overflow: 'hidden', 
            textOverflow: 'ellipsis', 
            whiteSpace: 'nowrap',
            color: '#722ed1'
          }}>
            {text}
          </div>
        ),
      },
      {
        title: 'Company',
        key: 'company',
        children: [
          {
            title: 'Name',
            dataIndex: ['company', 'name'],
            key: 'companyName',
            width: 200,
            sorter: (a, b) => a.company?.name.localeCompare(b.company?.name),
            render: (text) => (
              <div style={{ 
                maxWidth: '180px', 
                overflow: 'hidden', 
                textOverflow: 'ellipsis', 
                whiteSpace: 'nowrap' 
              }}>
                {text}
              </div>
            ),
          },
          {
            title: 'Catch Phrase',
            dataIndex: ['company', 'catchPhrase'],
            key: 'catchPhrase',
            width: 250,
            sorter: (a, b) => a.company?.catchPhrase.localeCompare(b.company?.catchPhrase),
            render: (text) => (
              <div style={{ 
                maxWidth: '230px', 
                overflow: 'hidden', 
                textOverflow: 'ellipsis', 
                whiteSpace: 'nowrap' 
              }}>
                {text}
              </div>
            ),
          },
          {
            title: 'BS',
            dataIndex: ['company', 'bs'],
            key: 'bs',
            width: 200,
            sorter: (a, b) => a.company?.bs.localeCompare(b.company?.bs),
            render: (text) => (
              <div style={{ 
                maxWidth: '180px', 
                overflow: 'hidden', 
                textOverflow: 'ellipsis', 
                whiteSpace: 'nowrap' 
              }}>
                {text}
              </div>
            ),
          },
        ],
      },
    ];

    return baseColumns.filter(column => columnVisibility[column.key]);
  };

  // Combine data from both APIs
  const getCombinedData = () => {
    const combined = [];
    
    // Add comments data
    commentsData.forEach(comment => {
      combined.push({
        ...comment,
        userId: null,
        userName: null,
        username: null,
        userEmail: null,
        address: null,
        phone: null,
        website: null,
        company: null
      });
    });
    
    // Add users data
    usersData.forEach(user => {
      combined.push({
        postId: null,
        id: null,
        name: null,
        email: null,
        body: null,
        userId: user.id,
        userName: user.name,
        username: user.username,
        userEmail: user.email,
        address: user.address,
        phone: user.phone,
        website: user.website,
        company: user.company
      });
    });
    
    return combined;
  };

  // Handle temporary column visibility changes in modal
  const handleTempColumnVisibilityChange = (columnKey, checked) => {
    setTempColumnVisibility(prev => ({
      ...prev,
      [columnKey]: checked
    }));
  };

  // Handle modal open - copy current visibility to temp state
  const handleModalOpen = () => {
    setTempColumnVisibility({ ...columnVisibility });
    setModalVisible(true);
  };

  // Handle apply button click
  const handleApply = () => {
    setColumnVisibility({ ...tempColumnVisibility });
    setModalVisible(false);
    message.success('Column settings applied successfully!');
  };

  // Handle modal cancel
  const handleCancel = () => {
    setModalVisible(false);
  };

  // Modal content for column selection
  const renderColumnSelector = () => {
    const columnOptions = [
      // Comments section
      { key: 'postId', label: 'Post ID' },
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email (Mail + Domain)' },
      { key: 'body', label: 'Body' },
      // Users section
      { key: 'userId', label: 'User ID' },
      { key: 'userName', label: 'User Name' },
      { key: 'username', label: 'Username' },
      { key: 'userEmail', label: 'User Email (Mail + Domain)' },
      { key: 'address', label: 'Address (Street, Suite, City, Zipcode, Geo)' },
      { key: 'phone', label: 'Phone' },
      { key: 'website', label: 'Website' },
      { key: 'company', label: 'Company (Name, Catch Phrase, BS)' },
    ];

    return (
      <div>
        <h3>Select columns to display:</h3>
        <Space direction="vertical" style={{ width: '100%' }}>
          <div style={{ marginBottom: '16px' }}>
            <h4 style={{ color: '#1890ff', marginBottom: '8px' }}>Comments Data</h4>
            {columnOptions.slice(0, 5).map(option => (
              <Checkbox
                key={option.key}
                checked={tempColumnVisibility[option.key]}
                onChange={(e) => handleTempColumnVisibilityChange(option.key, e.target.checked)}
                style={{ display: 'block', marginBottom: '4px' }}
              >
                {option.label}
              </Checkbox>
            ))}
          </div>
          <div>
            <h4 style={{ color: '#52c41a', marginBottom: '8px' }}>Users Data</h4>
            {columnOptions.slice(5).map(option => (
              <Checkbox
                key={option.key}
                checked={tempColumnVisibility[option.key]}
                onChange={(e) => handleTempColumnVisibilityChange(option.key, e.target.checked)}
                style={{ display: 'block', marginBottom: '4px' }}
              >
                {option.label}
              </Checkbox>
            ))}
          </div>
        </Space>
      </div>
    );
  };

  return (
    <div className="App">
      <div className="container">
        <div className="header">
          <h1>Comments & Users Data Table</h1>
          <Button 
            type="primary" 
            onClick={handleModalOpen}
            icon={<span>⚙️</span>}
          >
            Column Settings
          </Button>
        </div>

        <Table
          dataSource={getCombinedData()}
          columns={getColumns()}
          loading={loading}
          pagination={{
            pageSize: 60,
            showSizeChanger: false,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `${range[0]}-${range[1]} of ${total} items`,
          }}
          rowKey={(record, index) => `${record.id || record.userId}-${index}`}
          scroll={{ x: 1500, y: 500 }}
          size="middle"
        />

        <Modal
          title="Column Visibility Settings"
          visible={modalVisible}
          onOk={handleApply}
          onCancel={handleCancel}
          okText="Apply"
          cancelText="Cancel"
          width={500}
        >
          {renderColumnSelector()}
        </Modal>
      </div>
    </div>
  );
}

export default App;
