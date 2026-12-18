import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  updatePassword,
  loadUser,
} from "../../redux/actions/userActions";

import {
  clearErrors,
  updateReset,
} from "../../redux/slices/userSlice";

import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

const UpdatePassword = () => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordConfirm, setNewPasswordConfirm] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { error, isUpdated, loading } = useSelector(
    (state) => state.user
  );

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearErrors());
    }

    if (isUpdated) {
      toast.success("Password updated successfully");

      dispatch(loadUser());
      navigate("/users/me");

      dispatch(updateReset());
    }
  }, [dispatch, error, navigate, isUpdated]);

  const submitHandler = (e) => {
    e.preventDefault();

    const passwords = {
      oldPassword,
      newPassword,
      newPasswordConfirm,
    };

    dispatch(updatePassword(passwords));
  };

  return (
    <>
      <div className="row wrapper">
        <div className="col-10 col-lg-5 updatepassword">
          <form
            className="shadow-lg"
            onSubmit={submitHandler}
          >
            <h1 className="mt-2 mb-5">Update Password</h1>

            <div className="form-group">
              <label htmlFor="old_password_field">Old Password</label>
              <input
                type="password"
                id="old_password_field"
                className="form-control"
                name="oldPassword"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="new_password_field">New Password</label>
              <input
                type="password"
                id="new_password_field"
                className="form-control"
                name="newPassword"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="new_password_confirm_field">Confirm New Password</label>
              <input
                type="password"
                id="new_password_confirm_field"
                className="form-control"
                name="newPasswordConfirm"
                value={newPasswordConfirm}
                onChange={(e) => setNewPasswordConfirm(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn btn-block py-3"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default UpdatePassword;