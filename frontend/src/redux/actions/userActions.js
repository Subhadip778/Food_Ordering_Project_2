//Dispatch => Call API =>Update state based on success or failure

import api from "../../utils/api";
import {
  loginRequest,
  loginSuccess,
  loginFail,
  loadUserFail,
  logoutSuccess,
  logoutFail,
  updateRequest,
  updateSuccess,
  updateFail,
  forgotPasswordRequest,
  forgotPasswordSuccess,
  forgotPasswordFail,
  newPasswordRequest,
  newPasswordSuccess,
  newPasswordFail,
} from "../slices/userSlice";
import { clearCart } from "../slices/cartSlice";

const getErrorMessage = (error, fallback = "Something went wrong") =>
  error.response?.data?.message ||
  error.response?.data?.errMessage ||
  error.message ||
  fallback;

// LOGIN
export const login = (email, password) => async (dispatch) => {
  try {
    dispatch(loginRequest());
    const { data } = await api.post("/v1/users/login", {
      email,
      password,
    });
    dispatch(loginSuccess(data.data.user));
  } catch (error) {
    dispatch(loginFail(getErrorMessage(error, "Login failed")));
  }
};

// Register
export const register = (userData) => async (dispatch) => {
  try {
    dispatch(loginRequest());

    const { data } = await api.post("/v1/users/signup", userData, {
      headers: { "Content-Type": "application/json" },
    });
    dispatch(loginSuccess(data.data.user));
  } catch (error) {
    dispatch(loginFail(getErrorMessage(error, "Registration failed")));
  }
};

// Load user
export const loadUser = () => async (dispatch) => {
  try {
    dispatch(loginRequest());

    const { data } = await api.get("/v1/users/me");

    dispatch(loginSuccess(data.user));
  } catch (error) {
    dispatch(loadUserFail(getErrorMessage(error, "Not authenticated")));
  }
};

// Update profile
export const updateProfile = (userData) => async (dispatch) => {
  try {
    dispatch(updateRequest());

    const { data } = await api.put("/v1/users/me/update", userData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    dispatch(updateSuccess(data.success));
  } catch (error) {
    dispatch(updateFail(getErrorMessage(error, "Profile update failed")));
  }
};

// Update password
export const updatePassword = (passwords) => async (dispatch) => {
  try {
    dispatch(updateRequest());

    const { data } = await api.put("/v1/users/password/update", passwords, {
      headers: { "Content-Type": "application/json" },
    });
    dispatch(updateSuccess(data.success));
  } catch (error) {
    dispatch(updateFail(getErrorMessage(error, "Password update failed")));
  }
};

// Forgot password
export const forgotPassword = (emailData) => async (dispatch) => {
  try {
    dispatch(forgotPasswordRequest());

    const { data } = await api.post("/v1/users/forgetPassword", emailData, {
      headers: { "Content-Type": "application/json" },
    });
    dispatch(forgotPasswordSuccess(data.message));
  } catch (error) {
    dispatch(
      forgotPasswordFail(getErrorMessage(error, "Failed to send reset email"))
    );
  }
};

// Reset password
export const resetPassword = (token, passwords) => async (dispatch) => {
  try {
    dispatch(newPasswordRequest());

    const { data } = await api.patch(
      `/v1/users/resetPassword/${token}`,
      passwords,
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    dispatch(newPasswordSuccess(data.success));
  } catch (error) {
    dispatch(
      newPasswordFail(getErrorMessage(error, "Password reset failed"))
    );
  }
};

// Logout
export const logout = () => async (dispatch) => {
  try {
    await api.get("/v1/users/logout");
    dispatch(logoutSuccess());
    dispatch(clearCart());
  } catch (error) {
    dispatch(logoutFail(getErrorMessage(error, "Logout failed")));
  }
};