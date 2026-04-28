"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Bell, LogOut, User, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
  };

  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "admin":
        return "bg-red-500";
      case "mentor":
        return "bg-emerald-600";
      case "mentee":
        return "bg-purple-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <nav className="bg-white/80 backdrop-blur-xl border-b border-emerald-100/30 fixed top-0 left-0 right-0 z-50 shadow-sm transition-all duration-300">
      <div className="px-6 sm:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-4 lg:pl-0">
            {/* Mobile Menu Button */}
            <button 
              onClick={onMenuClick}
              className="lg:hidden p-3 text-emerald-900 hover:bg-emerald-50 rounded-2xl transition-all active:scale-95"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>

            {/* Logo - Visible on small screens */}
            <Link href="/" className="flex lg:hidden items-center gap-3">
              <div className="w-10 h-10 signature-gradient rounded-xl flex items-center justify-center text-white font-black shadow-lg">
                M
              </div>
              <span className="text-xl font-black text-emerald-950 font-manrope tracking-tight">
                MentorConnect
              </span>
            </Link>
          </div>

          {/* Right Side - User Info & Actions */}
          <div className="flex items-center gap-5">
            {/* Notifications */}
            <button className="relative p-3 text-emerald-900/40 hover:text-emerald-600 hover:bg-emerald-50 rounded-2xl transition-all active:scale-95">
              <Bell size={22} />
              <span className="absolute top-3 right-3 w-2 h-2 bg-emerald-500 rounded-full border-2 border-white"></span>
            </button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className={`flex items-center gap-3 pl-2 pr-4 py-2 rounded-2xl transition-all active:scale-95 border ${showDropdown ? 'bg-emerald-50 border-emerald-100 shadow-sm' : 'border-transparent hover:bg-emerald-50/50'}`}
              >
                {/* User Avatar */}
                <div className="relative w-11 h-11">
                  <div className={`w-full h-full rounded-2xl overflow-hidden border-2 border-white shadow-md flex items-center justify-center text-white font-black text-sm ${!user?.profile?.photo ? 'signature-gradient' : 'bg-white'}`}>
                    {user?.profile?.photo ? (
                      <Image
                        fill
                        src={user.profile.photo}
                        alt={user.profile?.fullName || "Avatar"}
                        className="object-cover"
                      />
                    ) : (
                      getInitials(user?.profile?.fullName || user?.email)
                    )}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full shadow-sm"></div>
                </div>

                {/* User Name & Role */}
                <div className="text-left hidden sm:block">
                  <p className="text-sm font-black text-emerald-950 font-manrope leading-none mb-1">
                    {user?.profile?.fullName || user?.email?.split("@")[0] || "User"}
                  </p>
                  <p className="text-[10px] text-emerald-700/40 font-black uppercase tracking-widest leading-none">
                    {user?.role || "Explorer"}
                  </p>
                </div>

                <ChevronDown
                  size={16}
                  className={`text-emerald-900/20 transition-transform duration-300 ${
                    showDropdown ? "rotate-180 text-emerald-600" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {showDropdown && (
                  <>
                    {/* Backdrop */}
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setShowDropdown(false)}
                    />

                    {/* Menu */}
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-4 w-72 bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-ambient border border-emerald-100/30 overflow-hidden z-50 p-2"
                    >
                      {/* User Info Header */}
                      <div className="px-6 py-6 bg-emerald-50/50 rounded-[1.5rem] mb-2 border border-emerald-100/10">
                        <div className="flex items-center gap-4 mb-4">
                           <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black shadow-lg ${!user?.profile?.photo ? 'signature-gradient' : 'bg-white border-2 border-white'}`}>
                              {user?.profile?.photo ? (
                                <img src={user.profile.photo} className="w-full h-full object-cover rounded-2xl" alt="" />
                              ) : getInitials(user?.profile?.fullName || user?.email)}
                           </div>
                           <div className="min-w-0">
                              <p className="text-base font-black text-emerald-950 font-manrope truncate leading-none mb-1">
                                {user?.profile?.fullName || "Fellow Member"}
                              </p>
                              <p className="text-[10px] text-emerald-700/60 font-black uppercase tracking-widest truncate">
                                {user?.email}
                              </p>
                           </div>
                        </div>
                        <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                          user?.role === "admin"
                            ? "bg-red-50 text-red-700 border-red-100"
                            : user?.role === "mentor"
                            ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                            : "bg-purple-100 text-purple-700 border-purple-200"
                        }`}>
                          {user?.role || 'User'} Sanctuary Access
                        </span>
                      </div>

                      {/* Menu Items */}
                      <div className="p-2 space-y-1">
                        <Link
                          href="/profile"
                          className="flex items-center justify-between px-5 py-4 text-sm font-bold text-emerald-950 hover:bg-emerald-50 rounded-2xl transition-all group"
                          onClick={() => setShowDropdown(false)}
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-white shadow-sm border border-emerald-100/20 rounded-xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                              <User size={18} />
                            </div>
                            <span>View Identity</span>
                          </div>
                          <ChevronDown size={14} className="-rotate-90 text-emerald-200 group-hover:text-emerald-600 transition-all" />
                        </Link>
                        <Link
                          href="/settings"
                          className="flex items-center justify-between px-5 py-4 text-sm font-bold text-emerald-950 hover:bg-emerald-50 rounded-2xl transition-all group"
                          onClick={() => setShowDropdown(false)}
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-white shadow-sm border border-emerald-100/20 rounded-xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                            </div>
                            <span>Settings</span>
                          </div>
                          <ChevronDown size={14} className="-rotate-90 text-emerald-200 group-hover:text-emerald-600 transition-all" />
                        </Link>
                      </div>

                      {/* Logout */}
                      <div className="p-2 pt-0 mt-2 border-t border-emerald-50">
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-4 w-full px-5 py-4 text-sm font-black uppercase tracking-widest text-red-500 hover:bg-red-50 rounded-2xl transition-all active:scale-95"
                        >
                          <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                            <LogOut size={18} />
                          </div>
                          Logout
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
