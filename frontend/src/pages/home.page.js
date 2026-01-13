import React, { useState } from "react";
import { useEffect } from "react";
import { baseUrl } from "../constants/api";
import axios from "axios";
import Spinner from "../components/ui/Spinner.component";

const HomePage = () => {

   const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const userId = localStorage.getItem("userId");
  const role = localStorage.getItem("roleof");


  useEffect(() => {
    setLoading(true);
    axios(baseUrl)
      .then((response) => {
        setLoading(false);
        // console.log(response.data);
        setData(response.data);

      })
      .catch((error) => {
        setError("An error occured");
      });
  }, []);


  return (
    <div className="container">
      <div className="row">
        <div className="col-12 text-center">
          <h1>Digital Knowledge Network</h1>
          <h4>Welcome to Dashboard {userId} {role}</h4>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
