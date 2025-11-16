"use client";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Separator } from "../ui/separator";
import { useUser } from "@/hooks/useUserSession";
import Link from "next/link";

function LeftSidebar() {
  const [user, setUsers] = useState({});
  const [postCount, setPostCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const { handleSignOut } = useUser();

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const response = await axios.get("/api/user");
      setUsers(response.data.user || {}); // Set the users object
      setPostCount(response.data.data || 0); // Set the post count
    } catch (error) {
      console.error("Error fetching user data or post count:", error);
      // Set default values on error
      setUsers({ 
        avatar: "https://images.unsplash.com/photo-1575995872537-3793d29d972c",
        fullname: "User",
        email: "",
        mobileno: "",
        shortBio: "",
        topSkills: []
      });
      setPostCount(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  if (loading) {
    return (
      <div className="fixed left-0 top-auto flex-col hidden h-screen gap-2 p-4 border-r shadow-xl xl:flex w-80">
        <div className="flex items-center justify-center h-full w-full">
          <div className="text-center">
            <div className="inline-block w-6 h-6 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin mb-2"></div>
            <p className="text-sm text-gray-500">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed left-0 top-auto flex-col hidden h-screen gap-2 p-4 border-r shadow-xl xl:flex w-80">
      <div>
        {/* User Info */}
        <Link href={user.id ? `/Profile/${user.id}` : '#'} className="p-4">
          <div className="flex flex-col items-center">
            <img
              src={user.avatar}
              alt={user.fullname}
              className="object-cover w-24 h-24 mb-4 border rounded-full"
            />
            <h3 className="text-lg font-semibold text-gray-800">
              {user.fullname}
            </h3>
            <p className="text-sm text-gray-500">{user.email}</p>
            <p className="text-sm text-gray-500">{user.mobileno}</p>
          </div>
          <div className="mt-4">
            <h4 className="font-semibold text-gray-700 text-md">Short Bio:</h4>
            <p className="text-sm text-gray-600">{user.shortBio || "N/A"}</p>
          </div>
          <div className="mt-4">
            <h4 className="font-semibold text-gray-700 text-md">Top Skills:</h4>
            <ul className="text-sm text-gray-600 list-disc list-inside">
              {user.topSkills && user.topSkills.length > 0 ? (
                user.topSkills.map((skill, index) => <li key={index}>{skill}</li>)
              ) : (
                <p>No skills added</p>
              )}
            </ul>
          </div>
        </Link>

        <Separator className="bg-neutral-200" />

        {/* Post Count */}
        <div className="p-4 mt-4 ">
          <h3 className="text-lg font-bold text-gray-700">Your Posts</h3>
          <p className="text-2xl font-semibold text-blue-600">{postCount}</p>
          <p className="text-sm text-gray-500">Total posts</p>
        </div>
      </div>

      {/* Logout Button */}
      <button onClick={handleSignOut} className="w-full px-4 py-2 text-white bg-red-500 rounded-md h-fit hover:bg-red-600">
        Logout
      </button>
    </div>
  );
}

export default LeftSidebar;