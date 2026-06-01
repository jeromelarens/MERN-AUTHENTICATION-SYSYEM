import {
  registerAPI,
  loginAPI,
  profileAPI,
} from "./authAPI";

export const registerService =
  async (data) => {

    const response =
      await registerAPI(data);

    return response.data;
};

export const loginService =
  async (data) => {

    const response =
      await loginAPI(data);

    return response.data;
};

export const profileService =
  async () => {

    const response =
      await profileAPI();

    return response.data;
};