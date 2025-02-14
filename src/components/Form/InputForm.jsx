import React from "react";
import "./InputForm.css";

const InputForm = ({ setCityName, formSubmitHandler, submitStatus }) => {
  const onChangeHandler = (e) => {
    setCityName(e.target.value.trim());
    // console.info(e.target.value);
  };

  return (
    <form className="inputBox" onSubmit={formSubmitHandler}>
      <input
        id="cityInput"
        type="text"
        placeholder="نام شهر یا کشور موردنظر را وارد کنید"
        onChange={onChangeHandler}
      />
      <input
        id="getWeatherBtn"
        type="submit"
        value="دریافت وضعیت هوا"
        disabled={submitStatus}
      />
    </form>
  );
};

export default InputForm;
