"use client";

import { deleteUser } from "@/services/userService";
import React from "react";
type Props = {
  item: any;
};
const Action = (props: Props) => {
  const { item } = props;
  const handleEdit = async (id: string) => {
    console.log("Edit user with ID:", id);
  };

  const handleDelete = async (id: string) => {
    let res = await deleteUser(id);
    console.log("Respond delete user:", res);
  };
  return (
    <div>
      <button
        onClick={() => handleEdit(item.id)}
        className="bg-pink-500 mr-3 hover:bg-pink-600 text-white text-sm px-3 py-1 rounded"
      >
        Edit
      </button>
      <button
        onClick={() => handleDelete(item.id)}
        className="bg-pink-100 hover:bg-pink-200 text-pink-700 border border-pink-400 text-sm px-3 py-1 rounded"
      >
        Delete
      </button>
    </div>
  );
};

export default Action;
