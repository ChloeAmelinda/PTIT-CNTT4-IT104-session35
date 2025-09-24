import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../store/slice/menuSlice";

import {
  DashboardOutlined,
  UserOutlined,
  DollarOutlined,
  BarChartOutlined,
  FileOutlined,
  LeftOutlined,
  RightOutlined,
} from "@ant-design/icons";

export default function SideMenu() {
  // Không dùng RootState, chỉ để any
  const collapsed = useSelector((state: any) => state.menu.collapsed);
  const dispatch = useDispatch();

  const items = [
    { icon: <DashboardOutlined />, label: "Bảng điều khiển" },
    { icon: <UserOutlined />, label: "Tài khoản" },
    { icon: <DollarOutlined />, label: "Tài sản" },
    { icon: <BarChartOutlined />, label: "Thống kê" },
    { icon: <FileOutlined />, label: "Tài liệu" },
  ];

  return (
    <div
      style={{
        width: collapsed ? "60px" : "200px",
        background: "#001529",
        color: "white",
        height: "100vh",
        padding: "10px",
        transition: "all 0.3s ease",
      }}
    >
      {items.map((item, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            alignItems: "center",
            padding: "10px",
            cursor: "pointer",
          }}
        >
          {item.icon}
          {!collapsed && <span style={{ marginLeft: 10 }}>{item.label}</span>}
        </div>
      ))}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "10px",
          cursor: "pointer",
          marginTop: "20px",
        }}
        onClick={() => dispatch(toggleMenu())}
      >
        {collapsed ? <RightOutlined /> : <LeftOutlined />}
        {!collapsed && <span style={{ marginLeft: 10 }}>Thu gọn</span>}
      </div>
    </div>
  );
}
