import React from "react";
("use client");
import { FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSelector } from "react-redux";

const Dsahboard = () => {
  const data = useSelector((state) => state.userLognInfo.value);
  console.log(data);

  return (
    <>
    
      <aside
        id="default-sidebar"
        className="fixed top-0 left-0 w-64 h-screen transition-transform -translate-x-full sm:translate-x-0"
        aria-label="Sidebar"
      >
        <div className=" bg-violet-400 h-full px-3 py-4 overflow-y-auto">
          <ul className="space-y-2 font-medium">
            <li>
              <a
                href="#"
                className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
              >
                <span className="ms-3">
                  <img
                    src="/userPhoto.png"
                    alt=""
                    className="rounded-full w-10"
                  />
                </span>
              </a>
            </li>
            <li>
              <Link
                to={"/"}
                className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
              >
                <FaHome />
              </Link>
            </li>
          </ul>
        </div>
      </aside>
      <div className="flex flex-wrap  ml-66">
        <div className="p-4 w-[400px]">
          <Card className="w-full ">
            <CardHeader>
              <CardTitle>Groups List</CardTitle>
            </CardHeader>
            <CardContent>
              <h1>{data}</h1>
            </CardContent>
          </Card>
        </div>

        <div className="p-4 w-[300px] ">
          <Card className="w-full ">
            <CardHeader>
              <CardTitle>Groups List</CardTitle>
            </CardHeader>
            <CardContent></CardContent>
          </Card>
        </div>

        <div className="p-4 w-[400px]">
          <Card className="w-full ">
            <CardHeader>
              <CardTitle>Groups List</CardTitle>
            </CardHeader>
            <CardContent></CardContent>
          </Card>
        </div>
        <div className="p-4 w-[400px]">
          <Card className="w-full ">
            <CardHeader>
              <CardTitle>Groups List</CardTitle>
            </CardHeader>
            <CardContent></CardContent>
          </Card>
        </div>
        <div className="p-4 w-[400px]">
          <Card className="w-full ">
            <CardHeader>
              <CardTitle>Groups List</CardTitle>
            </CardHeader>
            <CardContent></CardContent>
          </Card>
        </div>
        <div className="p-4 w-[400px]">
          <Card className="w-full ">
            <CardHeader>
              <CardTitle>Groups List</CardTitle>
            </CardHeader>
            <CardContent></CardContent>
          </Card>
        </div>
      </div>
    </>
  );
};

export default Dsahboard;
