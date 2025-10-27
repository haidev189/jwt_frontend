import { get, post, del} from "@/helper/network";

const registerNewUser = (
  email: string,
  phone: string,
  username: string,
  password: string
): Promise<any> => {
  return get("/register", { params: { email, phone, username, password } });
};

const loginUser = (valueLogin: string, password: string): Promise<any> => {
  try {
    return post("/login", { valueLogin, password });
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};

const getAllUsers = (): Promise<any> => {
  try {
    return get("/users");
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

const deleteUser = async (userId: string): Promise<any> => {
  try {
     await del("users/delete", { data: { userId } });
  } catch (error) {
    console.error("Error deleting user:", error);
    throw error;
  }
};

export { registerNewUser, loginUser, getAllUsers, deleteUser };
