import API from "../../api/axios";

export const registerAPI =
  async (data) => {

    return await API.post(
      "/auth/register",
      data
    );
};

export const loginAPI =
  async (data) => {

    return await API.post(
      "/auth/login",
      data
    );
};

export const profileAPI =
  async () => {

    return await API.get(
      "/user/profile"
    );
};