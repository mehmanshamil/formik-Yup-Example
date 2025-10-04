import { useFormik } from "formik";
import "./Form.css";
import React from "react";
import { FormSchema } from "../../assets/schema/FormSchema";
import axios from "axios";

const FormRegister = () => {
  const getAPiPost = async (data, formRes) => {
    await axios.post(
      "https://655f2b37879575426b44b8f7.mockapi.io/productss",
      data
    );
    formRes.resetForm();
  };

  const { handleSubmit, errors, handleChange, values } = useFormik({
    initialValues: {
      name: "",
      surname: "",
      password: "",
      term: false,
    },
    onSubmit: getAPiPost,
    validationSchema: FormSchema,
  });

  return (
    <form onSubmit={handleSubmit}>
      <h1>Form</h1>
      <div className="formItem">
        <label htmlFor="name">Name</label>
        <input
          onChange={handleChange}
          value={values.name}
          id="name"
          type="text"
          placeholder="name"
        />
        {errors.name && <span> {errors.name}</span>}
      </div>
      <div className="formItem">
        <label htmlFor="surname">Surname</label>
        <input
          onChange={handleChange}
          value={values.surname}
          id="surname"
          type="text"
          placeholder="Surname"
        />
        {errors.surname && <span> {errors.surname}</span>}
      </div>
      <div className="formItem">
        <label htmlFor="password">passwords</label>
        <input
          onChange={handleChange}
          value={values.password}
          id="password"
          type="password"
          placeholder="pasword"
        />
        {errors.password && <span> {errors.password}</span>}
      </div>
      <div className="formItem term">
        <input
          onChange={handleChange}
          value={values.term}
          type="checkbox"
          name="term"
        />
        <label htmlFor="">
          {" "}
          <a target="_blank" href="https://example.com/">
            Muqaile
          </a>{" "}
          sertlerini qebul edirem
        </label>
        {errors.term && <span> {errors.term}</span>}
      </div>
      <input className="btn" type="submit" value={"Gonder"} />
    </form>
  );
};

export default FormRegister;
