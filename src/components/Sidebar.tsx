import React from "react";
import { Thermometer, CloudRain, Wind, Home } from "lucide-react";
import Link from "next/link";
import { AiFillSetting } from "react-icons/ai";
export default function Sidebar() {
  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <Link href="/">
          <button className="sidebar-item">
            <Home size={24} className="sidebar-icon" />
            <span className="sidebar-text">Pogoda</span>
          </button>
        </Link>
        {/* <Link href="/temperatura">
          <button className="sidebar-item">
            <Thermometer size={24} className="sidebar-icon" />
            <span className="sidebar-text">Temperatura</span>
          </button>
        </Link>
        <Link href="/opady">
          <button className="sidebar-item">
            <CloudRain size={24} className="sidebar-icon" />
            <span className="sidebar-text">Opady deszczu</span>
          </button>
        </Link>
        <Link href="/powietrze">
          <button className="sidebar-item">
            <Wind size={24} className="sidebar-icon" />
            <span className="sidebar-text">Jakość powietrza</span>
          </button>
        </Link> */}
        <Link href="/settings">
          <button className="sidebar-item">
            <AiFillSetting size="20"/>
            <span className="sidebar-text">Ustawienia</span>
          </button>
        </Link>
      </nav>
    </aside>
  );
}
