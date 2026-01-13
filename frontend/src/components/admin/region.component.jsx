import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


const Staff = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    return (
        <div className="table-responsive">
            <div className="d-flex justify-content-start mb-3">
                {/* <button className="btn btn-sm btn-info text-capitalize rounded-0" onClick={() => navigate("/staff/add")}>
          <i className="fa-solid fa-plus"></i>
          Add Staff
        </button> */}
            </div>
            <table className="table table-bordered table-hover m-0 table-sm">
                <thead className="bg-dark">
                    <tr>
                        <th scope="col">SN</th>
                        <th scope="col">Region</th>
                    </tr>
                </thead>
                <tbody className="table-group-divider">
                    <tr>
                        <th scope="row">1</th>
                        <td>Asia</td>
                    </tr>

                    <tr>
                        <th scope="row">2</th>
                        <td>Europe</td>
                    </tr>
                </tbody>

            </table>
        </div>

    );
};


export default Staff;
